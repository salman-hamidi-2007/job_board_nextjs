import Link from "next/link";
import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";

interface AuthCardProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="flex items-center justify-between">
        <Link
          href={publicRoutes.home}
          className="text-lg font-black tracking-tight text-navy transition-colors hover:text-primary-dark"
        >
          InternMatch
        </Link>
        <ThemeToggle />
      </div>
      <Card className="rounded-[20px] border-border/80 shadow-md ring-0">
        <CardHeader className="gap-2">
          <CardTitle className="text-xl font-black">{title}</CardTitle>
          {description ? (
            <CardDescription className="leading-7">{description}</CardDescription>
          ) : null}
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}
