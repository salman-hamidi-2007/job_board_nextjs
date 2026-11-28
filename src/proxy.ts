import { NextResponse, type NextRequest } from "next/server";

import { authRoutes, dashboardRoutes } from "@/constants/routes";
import { getAccountTypeCookie, hasSessionFlagCookie } from "@/lib/api/session-cookie";

/**
 * Optimistic UX redirects only. Backend remains the authorization source of truth.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const cookieHeader = request.headers.get("cookie");
  const hasSession = hasSessionFlagCookie(cookieHeader);
  const accountType = getAccountTypeCookie(cookieHeader);

  const isAuthRoute = pathname.startsWith("/auth");
  const isDashboardRoute = pathname.startsWith("/dashboard");

  if (isDashboardRoute && !hasSession) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = authRoutes.login;
    loginUrl.search = "";
    loginUrl.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  // Require account_type too — a stale has_session cookie alone must not loop auth↔dashboard.
  if (isAuthRoute && hasSession && accountType) {
    const skipRedirect =
      pathname.startsWith(authRoutes.verifyEmail) ||
      pathname.startsWith(authRoutes.twoFactor) ||
      pathname.startsWith(authRoutes.accountActivation) ||
      pathname.startsWith(authRoutes.acceptInvitation);

    if (!skipRedirect) {
      const dashboardUrl = request.nextUrl.clone();
      dashboardUrl.pathname =
        accountType === "employer" ? dashboardRoutes.employer.root : dashboardRoutes.intern.root;
      dashboardUrl.search = "";
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/:path*"],
};
