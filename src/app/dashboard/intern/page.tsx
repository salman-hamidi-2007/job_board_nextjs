import type { Metadata } from "next";

import { InternOverview } from "@/features/profiles/components/intern-overview";

export const metadata: Metadata = {
  title: "داشبورد کارآموز",
  robots: { index: false, follow: false },
};

export default function InternDashboardPage() {
  return <InternOverview />;
}
