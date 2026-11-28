import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
});

function readEnv() {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

  if (!parsed.success) {
    throw new Error(
      "Invalid environment variables. Check NEXT_PUBLIC_API_BASE_URL in .env.local (see .env.example).",
    );
  }

  return parsed.data;
}

const env = readEnv();

export const appConfig = {
  apiBaseUrl: env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, ""),
  apiPrefix: "/api/v1",
  appUrl: (env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  requestTimeoutMs: 30_000,
} as const;

export function getApiOrigin(): string {
  return appConfig.apiBaseUrl;
}

export function getApiV1BaseUrl(): string {
  return `${appConfig.apiBaseUrl}${appConfig.apiPrefix}`;
}
