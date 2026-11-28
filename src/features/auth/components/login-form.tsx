"use client";

import Link from "next/link";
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
import { authRoutes } from "@/constants/routes";
import { useLoginMutation } from "@/features/auth/hooks/use-auth";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/auth.schema";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const loginMutation = useLoginMutation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    try {
      await loginMutation.mutateAsync({ ...values, next });
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors(error.fieldErrors, form.setError);
        form.setError("root", { message: error.message });
        return;
      }
      form.setError("root", { message: getErrorMessage(error) });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ایمیل</FormLabel>
              <FormControl>
                <Input {...field} type="email" className="dir-ltr" autoComplete="email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>رمز عبور</FormLabel>
              <FormControl>
                <Input {...field} type="password" autoComplete="current-password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.formState.errors.root ? (
          <p
            className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
            role="alert"
          >
            {form.formState.errors.root.message}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? "در حال ورود..." : "ورود"}
        </Button>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <Link href={authRoutes.forgotPassword} className="hover:text-foreground">
            رمز عبور را فراموش کرده‌ام
          </Link>
          <Link href={authRoutes.register} className="hover:text-foreground">
            حساب ندارید؟ ثبت‌نام
          </Link>
        </div>
      </form>
    </Form>
  );
}
