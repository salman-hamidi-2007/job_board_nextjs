"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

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
import { dashboardRoutes } from "@/constants/routes";
import { employerCompanyService } from "@/features/companies/services/employer-company.service";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";

export function AcceptInvitationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const form = useForm<{ token: string }>({
    values: { token: searchParams.get("token") ?? "" },
  });

  async function onSubmit(values: { token: string }) {
    try {
      await employerCompanyService.acceptInvitation(values.token.trim());
      toast.success("دعوت‌نامه پذیرفته شد.");
      router.replace(dashboardRoutes.organization.root);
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
          name="token"
          rules={{ required: "توکن دعوت الزامی است" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>توکن دعوت</FormLabel>
              <FormControl>
                <Input {...field} className="dir-ltr" />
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
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          پذیرش دعوت
        </Button>
      </form>
    </Form>
  );
}
