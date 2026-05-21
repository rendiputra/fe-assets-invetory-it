import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import type { ApiResponse, DashboardSummary } from "@/types";

// Query keys
export const dashboardKeys = {
  summary: ["dashboard", "summary"] as const,
};

// Get dashboard summary
export function useDashboardSummary() {
  return useQuery({
    queryKey: dashboardKeys.summary,
    queryFn: async () => {
      const response = await api.get<ApiResponse<DashboardSummary>>("/assets/dashboard/summary");
      return response.data;
    },
    staleTime: 60 * 1000, // 1 minute
  });
}