"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="fa" dir="rtl">
      <body className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-4 px-4 text-center">
        <h1 className="text-3xl font-bold">خطای غیرمنتظره</h1>
        <p>برنامه با خطای جدی مواجه شد. لطفاً صفحه را دوباره بارگذاری کنید.</p>
        <button type="button" onClick={reset}>
          تلاش مجدد
        </button>
      </body>
    </html>
  );
}
