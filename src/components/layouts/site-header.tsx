"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { SiteHeaderAuth } from "@/components/layouts/site-header-auth";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { publicRoutes } from "@/constants/routes";
import { useUiStore } from "@/stores/ui-store";

const navItems = [
  { href: publicRoutes.opportunities, label: "فرصت‌ها" },
  { href: publicRoutes.companies, label: "شرکت‌ها" },
  { href: publicRoutes.about, label: "درباره ما" },
  { href: publicRoutes.contact, label: "تماس" },
] as const;

export function SiteHeader() {
  const isMobileNavOpen = useUiStore((state) => state.isMobileNavOpen);
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-nav backdrop-blur-[20px]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3 md:gap-6">
          <Sheet open={isMobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="md:hidden"
                aria-label="منوی اصلی"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>منو</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-2" aria-label="ناوبری موبایل">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    asChild
                    variant="ghost"
                    className="justify-start font-medium"
                  >
                    <Link href={item.href} onClick={() => setMobileNavOpen(false)}>
                      {item.label}
                    </Link>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Link
            href={publicRoutes.home}
            className="text-lg font-black tracking-tight text-navy transition-colors hover:text-primary-dark"
          >
            InternMatch
          </Link>
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="ناوبری اصلی">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant="ghost" size="sm">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <SiteHeaderAuth />
        </div>
      </div>
    </header>
  );
}
