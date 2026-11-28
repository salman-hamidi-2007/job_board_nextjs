import type { Metadata } from "next";

import { AdminOverview } from "@/features/administration/components/admin-overview";

export const metadata: Metadata = {
  title: "پنل مدیریت",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <AdminOverview />;
}
