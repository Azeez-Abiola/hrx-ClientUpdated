import axios from 'axios';
import { refreshToken } from './auth';
import { getUserToken, storeUserToken, storeRefreshToken, clearAuthTokens } from './cookies';
import { isErrorSuppressed, NETWORK_SUPPRESS_MS, startNetworkSuppression } from '@/utils/toast-guard';
import { showErrorToast, showInfoToast } from '@/components/ui/toast';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
});

const http = {
  post: axiosInstance.post,
  get: axiosInstance.get,
  patch: axiosInstance.patch,
  put: axiosInstance.put,
  delete: axiosInstance.delete,
};

let isRefreshing = false;
let failedRequestsQueue: Array<() => void> = [];

function showNetworkToastOnce() {
  if (!isErrorSuppressed()) {
    showErrorToast('Error in network connection. Check your internet and try again.');
    startNetworkSuppression(NETWORK_SUPPRESS_MS);
  }
}

axiosInstance.interceptors.request.use(
  (config) => {
    if (!config.url?.includes("/auth/refresh-token")) {
      const accessToken = getUserToken();
      if (accessToken) {
        config.headers = config.headers || {};
        (config.headers as any).Authorization = accessToken.startsWith("Bearer ") ? accessToken : `Bearer ${accessToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// call refresh token endpoint passing refreshToken (from login response) as param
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

    if ((isTimeout || isNetwork || isOffline) && !originalRequest?.url?.includes("/auth/refresh-token")) {
      showNetworkToastOnce();
      (error as any).__networkToastShown = true;
      return Promise.reject(error);
    }

    const statusCode = error.response?.status;
    const message = error.response?.data?.message;
    const isAuthRequest = originalRequest?.url?.includes("/auth/login");
    const needsRefresh =
      (statusCode === 401 || statusCode === 403 ||
        /unauthorized|invalid|expired/i.test(String(message))) &&
      !originalRequest._retry &&
      !originalRequest?.url?.includes("/auth/refresh-token") &&
      !isAuthRequest;

    if (originalRequest?.url?.includes("/auth/refresh-token")) {
      clearAuthTokens();
      window.location.href = '/auth/login';
      return Promise.reject(error);
    }

    if (needsRefresh) {
      originalRequest._retry = true;
      if (isRefreshing) {
        return new Promise((resolve) => {
          failedRequestsQueue.push(() => {
            const t = getUserToken();
            if (originalRequest.headers && t) {
              (originalRequest.headers as any).Authorization = t.startsWith("Bearer ") ? t : `Bearer ${t}`;
            }
            resolve(axiosInstance(originalRequest));
          });
        })
      };

      isRefreshing = true;

      try {
        const { data } = await refreshToken();

        storeUserToken(data.accessToken);
        if (data.refreshToken) storeRefreshToken(data.refreshToken);

        setAuthTokenHeader(data.accessToken);

        if (originalRequest.headers) {
          (originalRequest.headers as any).Authorization =
            data.accessToken.startsWith("Bearer ") ? data.accessToken : `Bearer ${data.accessToken}`;
        }

        failedRequestsQueue.forEach(cb => cb());
        failedRequestsQueue = [];

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        clearAuthTokens();
        showInfoToast('Session expired. Please log in again.');
        window.location.href = '/auth/login';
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
  axiosInstance.defaults.headers.common.Authorization =
    accessToken.startsWith("Bearer ") ? accessToken : `Bearer ${accessToken}`;
};

export default http;