import { describe, expect, it } from "vitest";

import { dashboardRoutes } from "@/constants/routes";
import {
  getDashboardPathForAccountType,
  isSafeNextPath,
} from "@/features/auth/utils/dashboard-path";

describe("getDashboardPathForAccountType", () => {
  it("routes employers and interns", () => {
    expect(getDashboardPathForAccountType("employer")).toBe(dashboardRoutes.employer.root);
    expect(getDashboardPathForAccountType("intern")).toBe(dashboardRoutes.intern.root);
  });
});

describe("isSafeNextPath", () => {
  it("accepts same-origin relative paths", () => {
    expect(isSafeNextPath("/dashboard/intern")).toBe(true);
    expect(isSafeNextPath("/auth/login?next=/x")).toBe(true);
  });

  it("rejects open redirects", () => {
    expect(isSafeNextPath(null)).toBe(false);
    expect(isSafeNextPath("")).toBe(false);
    expect(isSafeNextPath("//evil.com")).toBe(false);
    expect(isSafeNextPath("https://evil.com")).toBe(false);
    expect(isSafeNextPath("/\\evil.com")).toBe(true);
  });
});
