import Link from "next/link";

import { publicRoutes } from "@/constants/routes";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-lg flex-1 flex-col justify-center gap-4 px-4 py-16 text-center">
      <p className="text-sm font-medium text-primary">۴۰۴</p>
      <h1 className="text-3xl font-bold text-foreground">صفحه پیدا نشد</h1>
      <p className="text-muted-foreground">آدرس وارد شده وجود ندارد یا منتقل شده است.</p>
      <Link
        href={publicRoutes.home}
        className="mx-auto rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
      >
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
