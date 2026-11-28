import type { ReactNode } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { adminNavItems } from "@/components/layouts/dashboard-nav";
import { RequireAuth } from "@/features/auth/components/require-auth";
import { RequireSuperAdmin } from "@/features/administration/components/require-super-admin";

export default function AdminDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <RequireSuperAdmin>
        <AppShell title="پنل مدیریت" navItems={adminNavItems}>
          {children}
        </AppShell>
      </RequireSuperAdmin>
    </RequireAuth>
  );
}
