import { describe, expect, it } from "vitest";

import {
  ACCOUNT_TYPE_COOKIE,
  getAccountTypeCookie,
  hasSessionFlagCookie,
  SESSION_FLAG_COOKIE,
} from "@/lib/api/session-cookie";

describe("hasSessionFlagCookie", () => {
  it("detects the session flag", () => {
    expect(hasSessionFlagCookie(null)).toBe(false);
    expect(hasSessionFlagCookie(`${SESSION_FLAG_COOKIE}=1`)).toBe(true);
    expect(hasSessionFlagCookie(`${SESSION_FLAG_COOKIE}=0`)).toBe(false);
    expect(
      hasSessionFlagCookie(`other=1; ${SESSION_FLAG_COOKIE}=1; ${ACCOUNT_TYPE_COOKIE}=intern`),
    ).toBe(true);
  });
});

describe("getAccountTypeCookie", () => {
  it("parses intern and employer only", () => {
    expect(getAccountTypeCookie(null)).toBeNull();
    expect(getAccountTypeCookie(`${ACCOUNT_TYPE_COOKIE}=intern`)).toBe("intern");
    expect(getAccountTypeCookie(`${ACCOUNT_TYPE_COOKIE}=employer`)).toBe("employer");
    expect(getAccountTypeCookie(`${ACCOUNT_TYPE_COOKIE}=admin`)).toBeNull();
  });
});
