import _ from "lodash";
import http from "./http";
import { UserLoginResponse } from "@/utils/model";
import { getRefreshToken } from "./cookies";
import Swal from "sweetalert2";
import useAuthStore from '@/store/auth';

interface GuestLoginPayload {
    email: string;
    otp?: string;
}
interface LoginPayload {
    email: string;
    password?: string;
    rememberMe?: boolean;
}

interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: UserLoginResponse;
}

interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
}

const REMEMBER_ME_KEY = 'remember_user';

export const saveCredentials = (email: string, password: string) => {
    localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({ email, password, timestamp: Date.now() }));
};

export const getStoredCredentials = () => {
    const stored = localStorage.getItem(REMEMBER_ME_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    const { timestamp } = parsed;

    // check if timestamp exists and is within 30 days
    const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
    if (timestamp && Date.now() - timestamp < thirtyDaysInMs) {
        return parsed;
    }

    clearStoredCredentials();
    return null;
};

export const clearStoredCredentials = () => {
    localStorage.removeItem(REMEMBER_ME_KEY);
};

export const loginAsGuest = (payload: GuestLoginPayload) => {
    return http.post<LoginResponse>('/auth/login/guest', payload);
};

export const loginUser = (payload: LoginPayload) => {
    return http.post<LoginResponse>('/auth/login/user', _.omit(payload, ['rememberMe']));
};

export const refreshToken = () => {
    const refreshTokenValue = getRefreshToken();
    if (!refreshTokenValue) throw new Error("No refresh token available, please login again");
    return http.get<RefreshTokenResponse>('/auth/refresh-token', {
        params: { refreshToken: refreshTokenValue },
    });
};

export const handleLogout = (navigate: (path: string) => void) => {
    Swal.fire({
        icon: 'question',
        text: 'Are you sure you want to log out?',
        showCancelButton: true,
        showConfirmButton: true,
        confirmButtonText: 'Yes, log out',
        cancelButtonText: 'Stay logged in',
        customClass: {
            confirmButton: 'gradient-button',
            cancelButton: 'swal-cancel'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const { logoutUser } = useAuthStore.getState();
            logoutUser();
            navigate("/auth/login");
        }
    })
};