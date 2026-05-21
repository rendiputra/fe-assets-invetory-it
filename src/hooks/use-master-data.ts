import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import type { ApiResponse } from "@/types";
import type { AssetCategory, AssetStatus, Location, PicAsset } from "@/types";

// Query keys
export const masterDataKeys = {
  categories: ["master-data", "categories"] as const,
  statuses: ["master-data", "statuses"] as const,
  locations: ["master-data", "locations"] as const,
  pics: ["master-data", "pics"] as const,
};

// Categories
export function useCategories() {
  return useQuery({
    queryKey: masterDataKeys.categories,
    queryFn: async () => {
      const response = await api.get<ApiResponse<AssetCategory[]>>("/assets/categories");
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Statuses
export function useStatuses() {
  return useQuery({
    queryKey: masterDataKeys.statuses,
    queryFn: async () => {
      const response = await api.get<ApiResponse<AssetStatus[]>>("/assets/statuses");
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

// Locations (hierarchical)
export function useLocations() {
  return useQuery({
    queryKey: masterDataKeys.locations,
    queryFn: async () => {
      const response = await api.get<ApiResponse<Location[]>>("/assets/locations");
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

// PICs
export function usePics() {
  return useQuery({
    queryKey: masterDataKeys.pics,
    queryFn: async () => {
      const response = await api.get<ApiResponse<PicAsset[]>>("/assets/master/pics");
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}

// Create category
export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; description?: string }) => {
      const response = await api.post<ApiResponse<AssetCategory>>("/assets/master/categories", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: masterDataKeys.categories });
    },
  });
}

// Create status
export function useCreateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; description?: string }) => {
      const response = await api.post<ApiResponse<AssetStatus>>("/assets/master/statuses", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: masterDataKeys.statuses });
    },
  });
}

// Create location
export function useCreateLocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; parent_location_id?: number; description?: string }) => {
      const response = await api.post<ApiResponse<Location>>("/assets/master/locations", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: masterDataKeys.locations });
    },
  });
}

// Create PIC
export function useCreatePic() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { nip: number; name: string; description?: string }) => {
      const response = await api.post<ApiResponse<PicAsset>>("/assets/master/pics", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: masterDataKeys.pics });
    },
  });
}