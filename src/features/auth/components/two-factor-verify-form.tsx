"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authRoutes } from "@/constants/routes";
import { useVerify2faMutation } from "@/features/auth/hooks/use-auth";
import { temp2faTokenStore } from "@/features/auth/utils/temp-2fa-token";

export function TwoFactorVerifyForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const verifyMutation = useVerify2faMutation();
  const [code, setCode] = useState("");
  const tempToken = temp2faTokenStore.get();

  if (!tempToken) {
    return (
      <div className="space-y-4 text-sm text-muted-foreground">
        <p>نشست تأیید دومرحله‌ای منقضی شده است. دوباره وارد شوید.</p>
        <Button asChild variant="outline" className="w-full">
          <Link href={authRoutes.login}>بازگشت به ورود</Link>
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        verifyMutation.mutate({ temp_token: tempToken, code: code.trim(), next });
      }}
    >
      <div className="space-y-2">
        <label htmlFor="otp" className="text-sm font-medium">
          کد یک‌بارمصرف
        </label>
        <Input
          id="otp"
          className="dir-ltr"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="123456"
          required
          minLength={6}
        />
      </div>
      <Button type="submit" className="w-full" disabled={verifyMutation.isPending}>
        تأیید و ورود
      </Button>
      <Button asChild variant="ghost" className="w-full">
        <Link href={authRoutes.login}>انصراف</Link>
      </Button>
    </form>
  );
}
