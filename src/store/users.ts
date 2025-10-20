import { create } from "zustand";
import http from "@/services/http";
import endpoints from "@/services/endpoints";
import { UsersListResponse, UsersMetricsResponse } from "@/utils/model";
import { showErrorToast } from "@/components/ui/toast";

interface UserStore {
  loading: boolean;
  usersMetrics: UsersMetricsResponse | null;
  fetchUsersMetrics: () => Promise<void>;
  users: UsersListResponse | [];
  fetchAllUsers: (params?: { page?: number; limit?: number }) => Promise<void>;
  disabled: boolean;
  disableUser: (userId: string) => Promise<void>;
}

const useUserStore = create<UserStore>((set) => ({
  loading: false,
  usersMetrics: null,
  users: [],
  disabled: false,

  fetchUsersMetrics: async () => {
    try {
      set({ loading: true });
      const response = await http.get<UsersMetricsResponse>(endpoints.getUsersMetrics);
      set({ usersMetrics: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch user metrics. Try again.";
      showErrorToast(errorMsg);
    } finally {
      set({ loading: false });
    }
  },

  fetchAllUsers: async ({ page = 1, limit = 10 } = {}) => {
    try {
      set({ loading: true });
      const response = await http.get<UsersListResponse>(endpoints.getAllUsers, { params: { page, limit } });
      set({ users: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch users. Try again.";
      showErrorToast(errorMsg);
    } finally {
      set({ loading: false });
    }
  },

  disableUser: async (userId: string) => {
    try {
      set({ loading: true });
      await http.put(endpoints.disableUser(userId));
      set({ disabled: true });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to disable user. Try again.";
      showErrorToast(errorMsg);
    } finally {
      set({ loading: false });
    }
  }
}));

export default useUserStore;