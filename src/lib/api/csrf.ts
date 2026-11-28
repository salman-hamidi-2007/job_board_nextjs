import axios from "axios";

import { appConfig, getApiV1BaseUrl } from "@/config/env";
import { asPartialRecord, readStringField } from "@/lib/api/normalize";

let csrfToken: string | null = null;
let csrfPromise: Promise<string | null> | null = null;

function readCsrfCookie(): string | null {
  if (typeof document === "undefined") {
    return null;
  }
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("csrftoken="));
  if (!match) {
    return null;
  }
  return decodeURIComponent(match.slice("csrftoken=".length));
}

export function getCsrfToken(): string | null {
  return csrfToken ?? readCsrfCookie();
}

export function clearCsrfToken(): void {
  csrfToken = null;
  csrfPromise = null;
}

/** GET /auth/csrf/ — sets cookie; body may include csrfToken. */
export async function ensureCsrfToken(force = false): Promise<string | null> {
  if (!force) {
    const existing = getCsrfToken();
    if (existing) {
      return existing;
    }
  }

  if (!csrfPromise) {
    csrfPromise = (async () => {
      try {
        const { data } = await axios.get<unknown>(`${getApiV1BaseUrl()}/auth/csrf/`, {
          timeout: appConfig.requestTimeoutMs,
          withCredentials: true,
          headers: { Accept: "application/json" },
        });
        const fromBody = readStringField(asPartialRecord(data), ["csrfToken", "csrf_token"]);
        const token = fromBody || readCsrfCookie();
        csrfToken = token;
        return token;
      } catch {
        csrfToken = readCsrfCookie();
        return csrfToken;
      } finally {
        csrfPromise = null;
      }
    })();
  }

  return csrfPromise;
}

export function csrfHeaders(): Record<string, string> {
  const token = getCsrfToken();
  return token ? { "X-CSRFToken": token } : {};
}
