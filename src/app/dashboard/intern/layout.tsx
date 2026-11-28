import type { ReactNode } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { internNavItems } from "@/components/layouts/dashboard-nav";
import { RequireAuth } from "@/features/auth/components/require-auth";

export default function InternDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth allowedAccountTypes={["intern"]}>
      <AppShell title="داشبورد کارآموز" navItems={internNavItems}>
        {children}
      </AppShell>
    </RequireAuth>
  );
}
