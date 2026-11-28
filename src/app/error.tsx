"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-full w-full max-w-lg flex-1 flex-col justify-center gap-4 px-4 py-16 text-center">
      <p className="text-sm font-medium text-danger">خطا</p>
      <h1 className="text-3xl font-bold text-foreground">مشکلی پیش آمد</h1>
      <p className="text-muted-foreground">
        لطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت با پشتیبانی تماس بگیرید.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mx-auto rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
      >
        تلاش مجدد
      </button>
    </main>
  );
}
