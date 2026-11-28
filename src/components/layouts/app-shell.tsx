"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLogoutMutation } from "@/features/auth/hooks/use-auth";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui-store";

export interface AppShellNavItem {
  href: string;
  label: string;
}

interface AppShellProps {
  title: string;
  navItems: AppShellNavItem[];
  children: ReactNode;
}

function NavLinks({
  items,
  pathname,
  onNavigate,
}: {
  items: AppShellNavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1" aria-label="ناوبری داشبورد">
      {items.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Button
            key={item.href}
            asChild
            variant={isActive ? "secondary" : "ghost"}
            className={cn(
              "justify-start font-medium",
              isActive &&
                "bg-theme-light font-bold text-primary shadow-none hover:bg-theme-light hover:text-primary dark:bg-sidebar-accent",
            )}
          >
            <Link href={item.href} onClick={onNavigate}>
              {item.label}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}

export function AppShell({ title, navItems, children }: AppShellProps) {
  const pathname = usePathname();
  const isSidebarOpen = useUiStore((state) => state.isSidebarOpen);
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);
  const logoutMutation = useLogoutMutation();

  return (
    <div className="flex min-h-full flex-1 bg-surface-alt">
      <aside className="hidden w-64 shrink-0 border-e border-border bg-sidebar p-4 md:block">
        <p className="mb-6 text-sm font-black tracking-tight text-navy">InternMatch</p>
        <NavLinks items={navItems} pathname={pathname} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between gap-3 border-b border-border/80 bg-card/90 px-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="منو"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>منوی داشبورد</SheetTitle>
                </SheetHeader>
                <div className="mt-4 px-2">
                  <NavLinks
                    items={navItems}
                    pathname={pathname}
                    onNavigate={() => setSidebarOpen(false)}
                  />
                </div>
              </SheetContent>
            </Sheet>
            <h1 className="text-base font-bold text-foreground">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
            >
              خروج
            </Button>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
