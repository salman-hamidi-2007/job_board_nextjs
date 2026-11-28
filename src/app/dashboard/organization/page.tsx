import type { Metadata } from "next";

import { OrganizationOverview } from "@/features/organization/components/organization-overview";

export const metadata: Metadata = {
  title: "داشبورد سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationDashboardPage() {
  return <OrganizationOverview />;
}
