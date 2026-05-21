"use client";

import { toast } from "@/components/ui/use-toast";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 30000,
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: string }>) => {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data;

      switch (status) {
        case 401:
          // Unauthorized - redirect to login
          if (typeof window !== "undefined") {
            localStorage.removeItem("auth_token");
            window.location.href = "/login";
          }
          break;
        case 403:
          toast({
            title: "Akses Ditolak",
            description: "Anda tidak memiliki izin untuk melakukan aksi ini.",
            variant: "destructive",
          });
          break;
        case 404:
          toast({
            title: "Tidak Ditemukan",
            description: data?.message || "Resource tidak ditemukan.",
            variant: "destructive",
          });
          break;
        case 422:
          // Validation error
          toast({
            title: "Validasi Gagal",
            description: data?.message || "Mohon periksa input Anda.",
            variant: "destructive",
          });
          break;
        case 500:
          toast({
            title: "Server Error",
            description: "Terjadi kesalahan di server. Silakan coba lagi.",
            variant: "destructive",
          });
          break;
        default:
          toast({
            title: "Error",
            description: data?.message || "Terjadi kesalahan yang tidak diketahui.",
            variant: "destructive",
          });
      }
    } else if (error.request) {
      // Network error
      toast({
        title: "Koneksi Gagal",
        description: "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Error",
        description: error.message || "Terjadi kesalahan yang tidak diketahui.",
        variant: "destructive",
      });
    }

    return Promise.reject(error);
  }
);

// Auth helpers
export const setAuthToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("auth_token", token);
  }
};

export const clearAuthToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_token");
  }
};

export const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token");
  }
  return null;
};

export default api;