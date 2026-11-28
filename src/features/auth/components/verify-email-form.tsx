"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  useResendVerificationMutation,
  useVerifyEmailMutation,
} from "@/features/auth/hooks/use-auth";
import {
  resendVerificationSchema,
  verifyEmailSchema,
  type ResendVerificationFormValues,
  type VerifyEmailFormValues,
} from "@/features/auth/schemas/auth.schema";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";

export function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";
  const initialToken = searchParams.get("token") ?? "";
  const autoVerified = useRef(false);

  const verifyMutation = useVerifyEmailMutation();
  const resendMutation = useResendVerificationMutation();

  const verifyForm = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    values: { token: initialToken },
  });

  const resendForm = useForm<ResendVerificationFormValues>({
    resolver: zodResolver(resendVerificationSchema),
    values: { email: initialEmail },
  });

  useEffect(() => {
    if (!initialToken || autoVerified.current) {
      return;
    }
    autoVerified.current = true;

    void verifyMutation.mutateAsync({ token: initialToken }).catch((error) => {
      if (error instanceof ApiError) {
        applyApiFieldErrors(error.fieldErrors, verifyForm.setError);
        verifyForm.setError("root", { message: error.message });
        return;
      }
      verifyForm.setError("root", { message: getErrorMessage(error) });
    });
    // Intentionally run once when a token is present in the URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialToken]);

  async function onVerify(values: VerifyEmailFormValues) {
    try {
      await verifyMutation.mutateAsync(values);
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors(error.fieldErrors, verifyForm.setError);
        verifyForm.setError("root", { message: error.message });
        return;
      }
      verifyForm.setError("root", { message: getErrorMessage(error) });
    }
  }

  async function onResend(values: ResendVerificationFormValues) {
    try {
      await resendMutation.mutateAsync(values.email);
    } catch (error) {
      resendForm.setError("root", { message: getErrorMessage(error) });
    }
  }

  return (
    <div className="space-y-8">
      {verifyMutation.isPending && initialToken ? (
        <p className="text-sm text-muted-foreground">در حال تأیید خودکار ایمیل...</p>
      ) : null}

      <Form {...verifyForm}>
        <form onSubmit={verifyForm.handleSubmit(onVerify)} className="space-y-4">
          <FormField
            control={verifyForm.control}
            name="token"
            render={({ field }) => (
              <FormItem>
                <FormLabel>توکن تأیید ایمیل</FormLabel>
                <FormControl>
                  <Input {...field} className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {verifyForm.formState.errors.root ? (
            <p
              className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
              role="alert"
            >
              {verifyForm.formState.errors.root.message}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={verifyMutation.isPending}>
            تأیید ایمیل
          </Button>
        </form>
      </Form>

      <Form {...resendForm}>
        <form
          onSubmit={resendForm.handleSubmit(onResend)}
          className="space-y-4 border-t border-border pt-6"
        >
          <p className="text-sm text-muted-foreground">توکن را دریافت نکردید؟ دوباره ارسال کنید.</p>
          <FormField
            control={resendForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ایمیل</FormLabel>
                <FormControl>
                  <Input {...field} type="email" className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {resendForm.formState.errors.root ? (
            <p
              className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
              role="alert"
            >
              {resendForm.formState.errors.root.message}
            </p>
          ) : null}
          <Button
            type="submit"
            variant="outline"
            className="w-full"
            disabled={resendMutation.isPending}
          >
            ارسال مجدد
          </Button>
        </form>
      </Form>
    </div>
  );
}
