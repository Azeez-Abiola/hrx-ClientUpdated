import { create } from "zustand";
import http from "@/services/http";
import endpoints from "@/services/endpoints";
import { PerformanceMetrics } from "@/utils/model";

interface PerformanceStore {
  fetching: boolean;
  performanceMetrics: PerformanceMetrics | null;
  fetchPerformanceMetrics: () => Promise<void>;
  metricsError: string | null;
}

const usePerformanceStore = create<PerformanceStore>((set) => ({
  fetching: false,
  performanceMetrics: null,
  metricsError: null,

  fetchPerformanceMetrics: async () => {
    try {
      set({ fetching: true });
      const response = await http.get<PerformanceMetrics>(endpoints.getPerformanceMetrics);
      set({ performanceMetrics: response.data });
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Failed to fetch performance metrics. Try again.";
      set({ metricsError: errorMsg });
    } finally {
      set({ fetching: false });
    }
  },
}));

export default usePerformanceStore;