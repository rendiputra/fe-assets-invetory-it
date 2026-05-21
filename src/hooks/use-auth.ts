import { useMutation } from "@tanstack/react-query";
import api, { setAuthToken, clearAuthToken } from "@/lib/api";
import type { ApiResponse, LoginRequest, RegisterRequest, AuthResponse } from "@/types";

// Login
export function useLogin() {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await api.post<ApiResponse<AuthResponse>>("/login", data);
      if (response.data.data?.token) {
        setAuthToken(response.data.data.token);
      }
      return response.data;
    },
  });
}

// Register
export function useRegister() {
  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const response = await api.post<ApiResponse<AuthResponse>>("/register", data);
      if (response.data.data?.token) {
        setAuthToken(response.data.data.token);
      }
      return response.data;
    },
  });
}

// Logout
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      await api.post("/logout");
      clearAuthToken();
    },
    onSuccess: () => {
      clearAuthToken();
    },
  });
}