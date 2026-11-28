import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شرایط استفاده",
  description: "شرایط استفاده از InternMatch",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12 leading-8 text-muted-foreground">
      <h1 className="text-3xl font-black tracking-tight text-navy">شرایط استفاده</h1>
      <p>
        با استفاده از InternMatch می‌پذیرید که اطلاعات ثبت‌شده دقیق باشد، از حساب خود محافظت کنید و
        از انتشار محتوای نادرست، توهین‌آمیز یا ناقض حقوق دیگران خودداری کنید.
      </p>
      <p>
        کارفرمایان تنها برای شرکت‌های تأییدشده می‌توانند فرصت عمومی منتشر کنند. InternMatch حق دارد
        محتوای ناقض قوانین یا شرایط پلتفرم را محدود یا حذف کند.
      </p>
      <p>
        این سند نسخه اولیه شرایط استفاده برای MVP است و ممکن است با توسعه قابلیت‌ها به‌روزرسانی شود.
      </p>
    </main>
  );
}
