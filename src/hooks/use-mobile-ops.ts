import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { assetKeys } from "./use-assets";
import type { ApiResponse } from "@/types";
import type { Asset, AssetLog, MoveAssetRequest, UpdateStatusRequest, AssetAttachment } from "@/types";

// Query keys
export const mobileOpsKeys = {
  scan: (code: string) => ["mobile-ops", "scan", code] as const,
  logs: (id: number) => ["mobile-ops", "logs", id] as const,
  attachments: (id: number) => ["mobile-ops", "attachments", id] as const,
};

// Scan asset by QR code
export function useScanAsset(assetCode: string) {
  return useQuery({
    queryKey: mobileOpsKeys.scan(assetCode),
    queryFn: async () => {
      const response = await api.get<ApiResponse<Asset>>(`/assets/scan/${assetCode}`);
      return response.data;
    },
    enabled: !!assetCode,
    staleTime: 30 * 1000, // 30 seconds - always want fresh data for scanning
  });
}

// Move asset (location/PIC handover)
export function useMoveAsset(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: MoveAssetRequest) => {
      const response = await api.post<ApiResponse<Asset>>(`/assets/${id}/move`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assetKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: assetKeys.lists() });
    },
  });
}

// Update asset status
export function useUpdateAssetStatus(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateStatusRequest) => {
      const formData = new FormData();
      formData.append("status_id", String(data.status_id));
      if (data.description) {
        formData.append("description", data.description);
      }
      if (data.photos) {
        data.photos.forEach((photo) => {
          formData.append("photos[]", photo);
        });
      }

      const response = await api.post<ApiResponse<Asset>>(`/assets/${id}/status`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assetKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: assetKeys.lists() });
    },
  });
}

// Get asset logs
export function useAssetLogs(id: number) {
  return useQuery({
    queryKey: mobileOpsKeys.logs(id),
    queryFn: async () => {
      const response = await api.get<ApiResponse<AssetLog[]>>(`/assets/${id}/logs`);
      return response.data;
    },
    enabled: !!id,
  });
}

// Get asset attachments
export function useAssetAttachments(id: number) {
  return useQuery({
    queryKey: mobileOpsKeys.attachments(id),
    queryFn: async () => {
      const response = await api.get<ApiResponse<AssetAttachment[]>>(`/assets/${id}/attachments`);
      return response.data;
    },
    enabled: !!id,
  });
}

// Upload attachment
export function useUploadAttachment(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ file, description }: { file: File; description?: string }) => {
      const formData = new FormData();
      formData.append("file", file);
      if (description) {
        formData.append("description", description);
      }

      const response = await api.post<ApiResponse<AssetAttachment>>(
        `/assets/${id}/attachments`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mobileOpsKeys.attachments(id) });
    },
  });
}

// Delete attachment
export function useDeleteAttachment(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (attachmentId: number) => {
      await api.delete(`/assets/attachments/${attachmentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mobileOpsKeys.attachments(id) });
    },
  });
}