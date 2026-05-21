import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import type { ApiResponse } from "@/types";
import type { AuditExpectedResponse, SubmitAuditRequest, AuditAsset } from "@/types";

// Query keys
export const auditKeys = {
  expected: (locationId: number) => ["audit", "expected", locationId] as const,
};

// Get expected assets for audit
export function useAuditExpected(locationId: number) {
  return useQuery({
    queryKey: auditKeys.expected(locationId),
    queryFn: async () => {
      const response = await api.get<ApiResponse<AuditExpectedResponse>>(
        `/assets/audit/locations/${locationId}/expected`
      );
      return response.data;
    },
    enabled: !!locationId,
  });
}

// Submit audit results
export function useSubmitAudit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      locationId,
      data,
    }: {
      locationId: number;
      data: SubmitAuditRequest;
    }) => {
      const response = await api.post<ApiResponse<{ submitted: number; found: number; missing: number }>>(
        `/assets/audit/locations/${locationId}/submit`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate all audit queries
      queryClient.invalidateQueries({ queryKey: ["audit"] });
    },
  });
}