import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";

interface ComingSoonProps {
  title: string;
  description?: string;
}

export function ComingSoon({
  title,
  description = "این بخش در فازهای بعدی پیاده‌سازی می‌شود.",
}: ComingSoonProps) {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-16">
      <Card>
        <CardHeader className="text-center">
          <p className="text-sm font-medium text-primary">InternMatch</p>
          <CardTitle className="text-3xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button asChild variant="outline">
            <Link href={publicRoutes.home}>بازگشت به صفحه اصلی</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
