import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserLoginResponse } from "../utils/model";
import { clearAuthTokens, storeRefreshToken, storeUserToken } from "../services/cookies";
import { showInfoToast } from "@/components/ui/toast";

export interface AuthStore {
    user: UserLoginResponse | null;
    loginUser: (userData: UserLoginResponse, accessToken: string, refreshToken: string, persistToken: boolean) => void;
    logoutUser: () => void;
}

const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            user: null,
            loginUser: (userData, accessToken, refreshToken, persistToken) => {
                storeUserToken(accessToken, persistToken);
                storeRefreshToken(refreshToken, persistToken);
                set({ user: userData })
            },
            logoutUser: () => {
                clearAuthTokens();
                set({ user: null })
                showInfoToast('You have been logged out.');
            },
        }),
        {
            name: "auth-storage",
            partialize: (state) => ({ user: state.user }),
        }
    )
);

export const isAdmin = () => {
    const user = useAuthStore.getState().user;
    return user?.role === "admin";
};

export const isUser = () => {
    // typeof window !== 'undefined' && window.location.pathname.includes('/user');
    const user = useAuthStore.getState().user;
    return user?.role === "user";
};

export const isGuest = () => {
    const user = useAuthStore.getState().user;
    return user?.role === "guest";
};

export default useAuthStore;