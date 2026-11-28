"use client";

import Link from "next/link";
import { useState } from "react";

import { SessionsPanel } from "@/features/auth/components/sessions-panel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authRoutes } from "@/constants/routes";
import { useDisable2faMutation } from "@/features/auth/hooks/use-auth";

export function SecuritySettings() {
  const disableMutation = useDisable2faMutation();
  const [disableCode, setDisableCode] = useState("");

  return (
    <div className="space-y-8">
      <SessionsPanel />

      <Card>
        <CardHeader>
          <CardTitle>احراز هویت دو مرحله‌ای</CardTitle>
          <CardDescription>فعال‌سازی TOTP یا غیرفعال‌سازی با کد فعلی.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild>
            <Link href={authRoutes.twoFactorSetup}>راه‌اندازی / فعال‌سازی 2FA</Link>
          </Button>
          <form
            className="flex flex-wrap items-end gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              disableMutation.mutate(
                { code: disableCode.trim() },
                { onSuccess: () => setDisableCode("") },
              );
            }}
          >
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground" htmlFor="disable-2fa">
                کد برای غیرفعال‌سازی
              </label>
              <Input
                id="disable-2fa"
                className="dir-ltr w-40"
                value={disableCode}
                onChange={(event) => setDisableCode(event.target.value)}
                placeholder="123456"
                minLength={6}
                required
              />
            </div>
            <Button type="submit" variant="outline" disabled={disableMutation.isPending}>
              غیرفعال‌سازی 2FA
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
