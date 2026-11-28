import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";

import { appConfig, getApiV1BaseUrl } from "@/config/env";
import { csrfHeaders, ensureCsrfToken } from "@/lib/api/csrf";
import { ApiError, toApiError } from "@/lib/api/errors";
import { clearSessionFlagCookie } from "@/lib/api/session-cookie";
import { consumeLegacyRefreshToken, tokenStore } from "@/lib/api/token-store";
import type { AuthTokens } from "@/types/api";

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let refreshPromise: Promise<string | null> | null = null;

const refreshClient = axios.create({
  baseURL: getApiV1BaseUrl(),
  timeout: appConfig.requestTimeoutMs,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

function createHttpClient(): AxiosInstance {
  const client = axios.create({
    baseURL: getApiV1BaseUrl(),
    timeout: appConfig.requestTimeoutMs,
    withCredentials: true,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  client.interceptors.request.use((config) => {
    const accessToken = tokenStore.getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as RetriableRequestConfig | undefined;
      const status = error.response?.status;

      if (!originalRequest || status !== 401 || originalRequest._retry) {
        return Promise.reject(toApiError(error));
      }

      const requestUrl = originalRequest.url ?? "";
      const isAuthEndpoint =
        requestUrl.includes("/auth/login/") ||
        requestUrl.includes("/auth/register/") ||
        requestUrl.includes("/auth/token/refresh/") ||
        requestUrl.includes("/auth/csrf/") ||
        requestUrl.includes("/auth/2fa/verify/");

      if (isAuthEndpoint) {
        return Promise.reject(toApiError(error));
      }

      originalRequest._retry = true;

      const nextAccessToken = await refreshAccessToken();

      if (!nextAccessToken) {
        tokenStore.clear();
        clearSessionFlagCookie();
        return Promise.reject(toApiError(error));
      }

      originalRequest.headers.Authorization = `Bearer ${nextAccessToken}`;
      return client.request(originalRequest);
    },
  );

  return client;
}

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        await ensureCsrfToken();
        const { data } = await refreshClient.post<AuthTokens>(
          "/auth/token/refresh/",
          {},
          { headers: csrfHeaders() },
        );
        tokenStore.setTokens({ access: data.access });
        return data.access;
      } catch {
        // Temporary compat: body refresh without CSRF if legacy token exists.
        const legacy = consumeLegacyRefreshToken();
        if (!legacy) {
          tokenStore.clear();
          clearSessionFlagCookie();
          return null;
        }
        try {
          const { data } = await refreshClient.post<AuthTokens>("/auth/token/refresh/", {
            refresh: legacy,
          });
          tokenStore.setTokens({ access: data.access });
          return data.access;
        } catch {
          tokenStore.clear();
          clearSessionFlagCookie();
          return null;
        }
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

export const apiClient = createHttpClient();

export async function apiRequest<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw error instanceof ApiError ? error : toApiError(error);
  }
}

export { refreshAccessToken };
