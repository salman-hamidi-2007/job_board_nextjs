import type { Metadata } from "next";

import { RecommendationsPanel } from "@/features/matching/components/recommendations-panel";

export const metadata: Metadata = {
  title: "پیشنهادها",
  robots: { index: false, follow: false },
};

export default function InternRecommendationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">پیشنهادهای تطبیق</h2>
        <p className="text-sm text-muted-foreground">
          فرصت‌های هم‌راستا با مهارت‌ها و پروفایل شما.
        </p>
      </div>
      <RecommendationsPanel />
    </div>
  );
}
