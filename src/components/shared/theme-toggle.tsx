"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { useIsClient } from "@/lib/hooks/use-is-client";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  const isDark = isClient && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isClient ? (isDark ? "حالت روشن" : "حالت تاریک") : "تغییر تم"}
      disabled={!isClient}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* Keep a single stable icon slot to avoid hydration markup mismatch */}
      <span className="relative size-4">
        <SunIcon
          className={`absolute inset-0 size-4 transition-opacity ${isClient && isDark ? "opacity-100" : "opacity-0"}`}
        />
        <MoonIcon
          className={`absolute inset-0 size-4 transition-opacity ${isClient && !isDark ? "opacity-100" : isClient ? "opacity-0" : "opacity-100"}`}
        />
      </span>
    </Button>
  );
}
