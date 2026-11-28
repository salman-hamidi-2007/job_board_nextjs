"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dashboardRoutes } from "@/constants/routes";
import { useConfirm2faMutation, useSetup2faMutation } from "@/features/auth/hooks/use-auth";

export function TwoFactorSetupForm() {
  const setupMutation = useSetup2faMutation();
  const confirmMutation = useConfirm2faMutation();
  const [code, setCode] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);

  if (recoveryCodes) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          کدهای بازیابی را در جای امن ذخیره کنید؛ فقط یک‌بار نمایش داده می‌شوند.
        </p>
        <ul className="dir-ltr space-y-1 rounded-md border border-border bg-muted/40 p-3 font-mono text-sm">
          {recoveryCodes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Button asChild className="w-full">
          <Link href={dashboardRoutes.intern.security}>بازگشت به امنیت</Link>
        </Button>
      </div>
    );
  }

  const setup = setupMutation.data;

  return (
    <div className="space-y-4">
      {!setup ? (
        <Button
          type="button"
          className="w-full"
          disabled={setupMutation.isPending}
          onClick={() => setupMutation.mutate()}
        >
          شروع راه‌اندازی
        </Button>
      ) : (
        <>
          <div className="space-y-2 text-sm">
            <p className="text-muted-foreground">Secret را در اپ Authenticator وارد کنید:</p>
            <p className="dir-ltr break-all rounded-md border border-border bg-muted/40 p-2 font-mono text-xs">
              {setup.secret}
            </p>
            <p className="dir-ltr break-all text-xs text-muted-foreground">{setup.otpauth_uri}</p>
          </div>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              confirmMutation.mutate(
                { code: code.trim() },
                {
                  onSuccess: (response) => setRecoveryCodes(response.recovery_codes),
                },
              );
            }}
          >
            <Input
              className="dir-ltr"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="کد ۶ رقمی"
              required
              minLength={6}
            />
            <Button type="submit" className="w-full" disabled={confirmMutation.isPending}>
              تأیید فعال‌سازی
            </Button>
          </form>
        </>
      )}
    </div>
  );
}
