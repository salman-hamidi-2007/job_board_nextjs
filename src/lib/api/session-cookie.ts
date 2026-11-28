/**
 * Non-sensitive UX cookies so Next.js Proxy can optimistically redirect.
 * Never store JWT here — Backend remains the authz source of truth.
 */

export const SESSION_FLAG_COOKIE = "internmatch.has_session";
export const ACCOUNT_TYPE_COOKIE = "internmatch.account_type";

function readCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) {
    return null;
  }

  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  if (!match) {
    return null;
  }

  return decodeURIComponent(match.slice(name.length + 1));
}

function cookieSecuritySuffix(): string {
  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    return "; Secure";
  }
  return "";
}

export function setSessionFlagCookie(accountType?: "intern" | "employer"): void {
  if (typeof document === "undefined") {
    return;
  }

  const secure = cookieSecuritySuffix();
  document.cookie = `${SESSION_FLAG_COOKIE}=1; Path=/; SameSite=Lax${secure}`;

  if (accountType) {
    document.cookie = `${ACCOUNT_TYPE_COOKIE}=${encodeURIComponent(accountType)}; Path=/; SameSite=Lax${secure}`;
  }
}

export function clearSessionFlagCookie(): void {
  if (typeof document === "undefined") {
    return;
  }

  const secure = cookieSecuritySuffix();
  document.cookie = `${SESSION_FLAG_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  document.cookie = `${ACCOUNT_TYPE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}

export function hasSessionFlagCookie(cookieHeader: string | null): boolean {
  return readCookieValue(cookieHeader, SESSION_FLAG_COOKIE) === "1";
}

export function getAccountTypeCookie(cookieHeader: string | null): "intern" | "employer" | null {
  const value = readCookieValue(cookieHeader, ACCOUNT_TYPE_COOKIE);
  if (value === "intern" || value === "employer") {
    return value;
  }
  return null;
}
