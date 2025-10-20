import axios from 'axios';
import { refreshToken } from './auth';
// import toast from 'react-hot-toast';
import { isErrorSuppressed, NETWORK_SUPPRESS_MS, startNetworkSuppression } from '@/utils/toast-guard';
import { getUserToken, storeUserToken, storeRefreshToken, clearAuthTokens } from './cookies';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
});

const http = {
  post: axiosInstance.post,
  put: axiosInstance.put,
  get: axiosInstance.get,
  delete: axiosInstance.delete,
  patch: axiosInstance.patch,
};

let isRefreshing = false;
let failedRequestsQueue: Array<() => void> = [];

function showNetworkToastOnce() {
  if (!isErrorSuppressed()) {
    console.log('Error in network connection. Check your internet and try again.');
    startNetworkSuppression(NETWORK_SUPPRESS_MS);
  }
}

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = getUserToken();
    if (accessToken) {
      config.headers = config.headers || {};
      config.headers["x-auth-token"] = accessToken;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// call refresh token endpoint passing refreshToken (from login response) as x-refresh-token header 
// set/store res as new accessToken and update axios instance with res (accessToken)
// if refresh token is invalid/expiers (after 7 days), redirect to login page
//  + network/timeout handling
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isTimeout = error.code === 'ECONNABORTED';
    const isNetwork = !error.response;
    const isOffline = typeof navigator !== 'undefined' && navigator && navigator.onLine === false;

    if ((isTimeout || isNetwork || isOffline) && originalRequest?.url !== "/auth/refresh-token") {
      showNetworkToastOnce();
      (error as any).__networkToastShown = true;
      return Promise.reject(error);
    }

    const statusCode = error.response?.statusCode;
    const message = error.response?.data?.message;
    if (
      (statusCode === 401 || message?.includes('Unauthorized') || message?.includes("Invalid token")) &&
      !originalRequest._retry && originalRequest.url !== '/auth/refresh-token'
    ) {
      originalRequest._retry = true;
      if (isRefreshing) {
        return new Promise((resolve) => {
          failedRequestsQueue.push(() => {
            originalRequest.headers['x-auth-token'] = getUserToken();
            resolve(axiosInstance(originalRequest));
          })
        })
      };

      isRefreshing = true;

      try {
        const { data } = await refreshToken();

        storeUserToken(data.accessToken);
        if (data.accessToken) {
          storeRefreshToken(data.accessToken);
        }

        setAuthTokenHeader(data.accessToken);

        originalRequest.headers['x-auth-token'] = data.accessToken;

        failedRequestsQueue.forEach(cb => cb());
        failedRequestsQueue = [];

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        clearAuthTokens();
        window.location.href = '/auth/admin/login';
        console.log('Session expired. Please log in again.');
        console.log('Refresh token error:', refreshError);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const setAuthTokenHeader = (accessToken: string) => {
  axiosInstance.defaults.headers.common['x-auth-token'] = accessToken;
};

export default http;