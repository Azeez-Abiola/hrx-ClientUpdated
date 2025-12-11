import { create } from "zustand";
import http from "@/services/http";
import endpoints from "@/services/endpoints";
import { Department, Departments } from "@/utils/model";
import { showErrorToast, showSuccessToast } from "@/components/ui/toast";

interface DepartmentStore {
  loading: boolean;
  creating: boolean;
  departments: Department[];
  fetchDepartments: (params?: { page?: number; limit?: number }) => Promise<void>;
  createDepartment: (name: string, description: string) => Promise<void>;
  departmentError?: string | null;
}

const useDepartmentStore = create<DepartmentStore>((set) => ({
  loading: false,
  creating: false,
  departments: [],
  departmentError: null,

  fetchDepartments: async ({ page = 1, limit = 10 } = {}) => {
    try {
      set({ loading: true });
      const response = await http.get<Departments>(endpoints.getDepartments, {
        params: { page, limit }
      });
      set({ departments: response.data.results });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch departments. Try again.";
      console.log(errorMsg);
      set({ departmentError: errorMsg })
    } finally {
      set({ loading: false });
    }
  },

  createDepartment: async (name: string, description: string) => {
    try {
      set({ creating: true });
      await http.post(endpoints.createDepartment, { name, description });
      showSuccessToast("Department created successfully.");
      set({ creating: false });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to create department. Try again.";
      showErrorToast(errorMsg);
    } finally {
      set({ creating: false });
    }
  }
}));

export default useDepartmentStore;