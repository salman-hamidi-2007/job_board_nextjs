import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: "سیاست حریم خصوصی InternMatch",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12 leading-8 text-muted-foreground">
      <h1 className="text-3xl font-black tracking-tight text-navy">حریم خصوصی</h1>
      <p>
        InternMatch اطلاعات حساب، پروفایل و درخواست‌های شما را برای ارائه خدمات پلتفرم پردازش
        می‌کند. داده‌های حساس احراز هویت در سمت Backend با کنترل دسترسی نگهداری می‌شوند و Frontend
        هیچ secret یا کلید خصوصی را ذخیره نمی‌کند.
      </p>
      <p>
        رزومه‌ها و مدارک خصوصی از طریق مسیرهای مجاز Backend در دسترس قرار می‌گیرند و نباید به‌صورت
        عمومی قابل دسترسی فرض شوند.
      </p>
      <p>
        می‌توانید درخواست اصلاح یا حذف داده‌های قابل‌شناسایی خود را از طریق کانال پشتیبانی ارسال
        کنید. این متن نسخه اولیه سیاست حریم خصوصی برای MVP است و با تکمیل محصول به‌روزرسانی می‌شود.
      </p>
    </main>
  );
}
