import type { ReactNode } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { employerNavItems } from "@/components/layouts/dashboard-nav";
import { RequireAuth } from "@/features/auth/components/require-auth";

export default function EmployerDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth allowedAccountTypes={["employer"]}>
      <AppShell title="داشبورد کارفرما" navItems={employerNavItems}>
        {children}
      </AppShell>
    </RequireAuth>
  );
}
