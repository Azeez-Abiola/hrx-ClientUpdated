import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserLogin } from "../utils/model";
import { clearAuthTokens, storeRefreshToken, storeUserToken } from "../services/cookies";

export interface AuthStore {
    user: UserLogin | null;
    loginUser: (userData: UserLogin, accessToken: string, refreshToken: string, persistToken: boolean) => void;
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
            },
        }),
        {
            name: "auth-storage",
            partialize: (state) => ({ user: state.user }),
        }
    )
);

export const isSuperAdmin = () => {
    const user = useAuthStore.getState().user;
    return user?.role === "super-admin";
};

export default useAuthStore;