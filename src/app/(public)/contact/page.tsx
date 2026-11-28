import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/features/contact/components/contact-form";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "ارسال پیام به تیم InternMatch",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-8 px-4 py-12">
      <header className="space-y-2">
        <p className="text-sm font-bold text-primary">پشتیبانی</p>
        <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">تماس با ما</h1>
        <p className="leading-7 text-muted-foreground">
          سؤال یا پیشنهاد دارید؟ پیام خود را ارسال کنید. تا زمان آماده‌شدن endpoint تماس، ارسال از
          طریق ایمیل کلاینت انجام می‌شود.
        </p>
      </header>

      <Card className="rounded-[20px]">
        <CardHeader>
          <CardTitle>فرم تماس</CardTitle>
          <CardDescription className="dir-ltr text-start">
            support@internmatch.local
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </main>
  );
}
