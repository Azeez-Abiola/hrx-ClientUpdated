import _ from "lodash";
import http from "./http";
import { UserLogin } from "@/utils/model";
import { getRefreshToken } from "./cookies";

interface LoginPayload {
    email: string;
    password: string;
    rememberMe: boolean;
}

interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: UserLogin
}

interface RefreshTokenResponse {
    accessToken: string;
}

const REMEMBER_ME_KEY = 'remember_user';

export const saveCredentials = (email: string, password: string) => {
    localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({ email, password }));
};

export const getStoredCredentials = () => {
    const stored = localStorage.getItem(REMEMBER_ME_KEY);
    return stored ? JSON.parse(stored) : null;
};

export const clearStoredCredentials = () => {
    localStorage.removeItem(REMEMBER_ME_KEY);
};

export const loginUser = (payload: LoginPayload) => {
    return http.post<LoginResponse>('/auth/login', _.omit(payload, ['rememberMe']));
};

export const refreshToken = () => {
    const refreshTokenValue = getRefreshToken();
    if (!refreshTokenValue) throw new Error("No refresh token available, please login again");
    return http.post<RefreshTokenResponse>(
        '/auth/refresh-token',
        {},
        {
            headers: {
                'x-refresh-token': refreshTokenValue,
            },
        }
    );
};