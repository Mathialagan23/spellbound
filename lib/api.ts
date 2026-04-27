"use client";

import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window === "undefined") return config;

  const token = window.localStorage.getItem("spellbound_access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let isRefreshing = false;
let queuedRequests: Array<(token: string | null) => void> = [];

const processQueue = (token: string | null) => {
  queuedRequests.forEach((resolve) => resolve(token));
  queuedRequests = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    if (!originalRequest || typeof window === "undefined") {
      return Promise.reject(error);
    }

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        queuedRequests.push((token) => {
          if (!token) {
            reject(error);
            return;
          }

          originalRequest.headers.set("Authorization", `Bearer ${token}`);
          resolve(api(originalRequest));
        });
      });
    }

    isRefreshing = true;
    originalRequest._retry = true;

    try {
      const refreshToken = window.localStorage.getItem("spellbound_refresh_token");
      if (!refreshToken) throw new Error("Missing refresh token");

      const response = await axios.post(`${baseURL}/api/auth/refresh`, { refreshToken }, { withCredentials: true });
      const newAccessToken = response.data?.accessToken as string | undefined;
      const newRefreshToken = response.data?.refreshToken as string | undefined;

      if (!newAccessToken) throw new Error("Refresh failed");

      window.localStorage.setItem("spellbound_access_token", newAccessToken);
      if (newRefreshToken) {
        window.localStorage.setItem("spellbound_refresh_token", newRefreshToken);
      }

      processQueue(newAccessToken);
      originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(null);
      window.localStorage.removeItem("spellbound_access_token");
      window.localStorage.removeItem("spellbound_refresh_token");
      window.location.href = "/";
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
