/**
 * Access token: in-memory only.
 * Refresh lives in HttpOnly cookie (`refresh_token`) — never sessionStorage.
 */

const LEGACY_REFRESH_KEY = "internmatch.refresh";

let accessToken: string | null = null;

function canUseDocument(): boolean {
  return typeof document !== "undefined";
}

function canUseSessionStorage(): boolean {
  return typeof window !== "undefined" && typeof sessionStorage !== "undefined";
}

function hasUxSessionCookie(): boolean {
  if (!canUseDocument()) {
    return false;
  }
  return document.cookie
    .split(";")
    .some((part) => part.trim().startsWith("internmatch.has_session="));
}

/** One-shot read of pre-migration sessionStorage refresh for body fallback. */
export function consumeLegacyRefreshToken(): string | null {
  if (!canUseSessionStorage()) {
    return null;
  }
  const value = sessionStorage.getItem(LEGACY_REFRESH_KEY);
  sessionStorage.removeItem(LEGACY_REFRESH_KEY);
  return value;
}

export const tokenStore = {
  getAccessToken(): string | null {
    return accessToken;
  },

  setAccessToken(token: string | null): void {
    accessToken = token;
  },

  /** @deprecated Refresh is HttpOnly; kept as no-op clear of legacy storage. */
  clearLegacyRefresh(): void {
    if (canUseSessionStorage()) {
      sessionStorage.removeItem(LEGACY_REFRESH_KEY);
    }
  },

  setTokens(tokens: { access: string; refresh?: string }): void {
    this.setAccessToken(tokens.access);
    // Ignore refresh JSON if present — cookie is authoritative.
    this.clearLegacyRefresh();
  },

  clear(): void {
    accessToken = null;
    this.clearLegacyRefresh();
  },

  hasSession(): boolean {
    return Boolean(this.getAccessToken() || hasUxSessionCookie());
  },
};
