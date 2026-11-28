import type { Metadata } from "next";

import { EmployerOverview } from "@/features/profiles/components/employer-overview";

export const metadata: Metadata = {
  title: "داشبورد کارفرما",
  robots: { index: false, follow: false },
};

export default function EmployerDashboardPage() {
  return <EmployerOverview />;
}
