import type { Metadata } from "next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "آشنایی با مأموریت و رویکرد InternMatch",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-3">
        <p className="text-sm font-bold text-primary">InternMatch</p>
        <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">درباره ما</h1>
        <p className="leading-8 text-muted-foreground">
          InternMatch بستری برای ارتباط میان کارجویان، کارفرمایان و سازمان‌هاست؛ با تمرکز روی
          فرصت‌های کارآموزی، شغلی و پروژه‌ای و تجربه کاربری فارسی.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>مأموریت</CardTitle>
        </CardHeader>
        <CardContent className="leading-8 text-muted-foreground">
          کاهش فاصله بین استعداد و فرصت؛ از کشف موقعیت مناسب تا پیگیری درخواست همکاری، با اتکا به
          داده و قوانین دسترسی نقش‌محور.
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>چه کسانی از پلتفرم استفاده می‌کنند؟</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 leading-8 text-muted-foreground">
          <p>کارجویان و کارآموزان برای ساخت پروفایل، رزومه و ارسال درخواست.</p>
          <p>کارفرمایان برای انتشار فرصت و بررسی متقاضیان.</p>
          <p>مدیران سازمان و مدیر کل سیستم برای مدیریت اعضا، تأیید شرکت‌ها و نظارت محتوا.</p>
        </CardContent>
      </Card>
    </main>
  );
}
