import type { ReactNode } from "react";

import { AppShell } from "@/components/layouts/app-shell";
import { organizationNavItems } from "@/components/layouts/dashboard-nav";
import { RequireAuth } from "@/features/auth/components/require-auth";
import { CompanyWorkspaceProvider } from "@/features/organization/context/company-workspace";
import { RequireOrganizationAccess } from "@/features/organization/components/require-organization-access";

export default function OrganizationDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth allowedAccountTypes={["employer"]}>
      <CompanyWorkspaceProvider>
        <RequireOrganizationAccess>
          <AppShell title="داشبورد سازمان" navItems={organizationNavItems}>
            {children}
          </AppShell>
        </RequireOrganizationAccess>
      </CompanyWorkspaceProvider>
    </RequireAuth>
  );
}
