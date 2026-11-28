import { dashboardRoutes } from "@/constants/routes";
import type { AccountType } from "@/types/api";

export function getDashboardPathForAccountType(accountType: AccountType): string {
  if (accountType === "employer") {
    return dashboardRoutes.employer.root;
  }

  return dashboardRoutes.intern.root;
}

export function isSafeNextPath(nextPath: string | null | undefined): nextPath is string {
  if (!nextPath) {
    return false;
  }

  return nextPath.startsWith("/") && !nextPath.startsWith("//") && !nextPath.includes("://");
}
