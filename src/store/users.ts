import { create } from "zustand";
import http from "@/services/http";
import endpoints from "@/services/endpoints";
import { UserSessionsResponse, UsersListResponse, UsersMetricsResponse } from "@/utils/model";
import { showErrorToast } from "@/components/ui/toast";

interface UserStore {
  loading: boolean;
  usersMetrics: UsersMetricsResponse | null;
  fetchUsersMetrics: () => Promise<void>;
  users: UsersListResponse | [];
  fetchAllUsers: (params?: { page?: number; limit?: number }) => Promise<void>;
  departmentFilter?: string | null;
  setDepartmentFilter: (departmentId?: string | null) => void;
  disabled: boolean;
  disableUser: (userId: string) => Promise<void>;
  userSessions: UserSessionsResponse | null;
  fetchUserSessions: (params: { page?: number; limit?: number; userId: string }) => Promise<void>;
  metricsError: string | null;
  usersError: string | null;
  sessionsError: string | null;
}

const useUserStore = create<UserStore>((set, get) => ({
  loading: false,
  usersMetrics: null,
  users: [],
  disabled: false,
  userSessions: null,
  metricsError: null,
  usersError: null,
  sessionsError: null,
  departmentFilter: null,
  setDepartmentFilter: (departmentId) => {
    set({ departmentFilter: departmentId ?? null });
  },

  fetchUsersMetrics: async () => {
    try {
      set({ loading: true });
      const response = await http.get<UsersMetricsResponse>(endpoints.getUsersMetrics);
      set({ usersMetrics: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch user metrics. Try again.";
      set({ metricsError: errorMsg });
    } finally {
      set({ loading: false });
    }
  },

  fetchAllUsers: async ({ page = 1, limit = 10 } = {}) => {
    try {
      set({ loading: true });
      const departmentId = get().departmentFilter;

      const params: Record<string, any> = { page, limit };
      if (departmentId) {
        params.department = departmentId;
      }
      const response = await http.get<UsersListResponse>(endpoints.getAllUsers, { params });
      set({ users: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch users. Try again.";
      set({ usersError: errorMsg });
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
  },

  fetchUserSessions: async ({ userId, page = 1, limit = 10 }: { userId: string; page?: number; limit?: number }) => {
    try {
      set({ loading: true });
      const response = await http.get<UserSessionsResponse>(endpoints.userSessions(userId), { params: { page, limit } });
      set({ userSessions: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch user sessions. Try again.";
      set({ sessionsError: errorMsg });
    } finally {
      set({ loading: false });
    }
  },
}));

export default useUserStore;