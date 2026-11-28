"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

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
import { Textarea } from "@/components/ui/textarea";
import { useUpdateEmployerProfileMutation } from "@/features/profiles/hooks/use-employer-profile";
import type { EmployerProfile } from "@/features/profiles/types/employer-profile.types";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";

interface EmployerProfileFormProps {
  profile: EmployerProfile;
}

type FormValues = {
  first_name: string;
  last_name: string;
  job_title: string;
  phone: string;
  about: string;
};

export function EmployerProfileForm({ profile }: EmployerProfileFormProps) {
  const updateMutation = useUpdateEmployerProfileMutation();
  const form = useForm<FormValues>({
    defaultValues: {
      first_name: profile.first_name,
      last_name: profile.last_name,
      job_title: profile.job_title,
      phone: profile.phone,
      about: profile.about,
    },
  });

  useEffect(() => {
    form.reset({
      first_name: profile.first_name,
      last_name: profile.last_name,
      job_title: profile.job_title,
      phone: profile.phone,
      about: profile.about,
    });
  }, [form, profile]);

  async function onSubmit(values: FormValues) {
    try {
      await updateMutation.mutateAsync(values);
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
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نام</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نام خانوادگی</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="job_title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>سمت</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>تلفن</FormLabel>
              <FormControl>
                <Input {...field} className="dir-ltr" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="about"
          render={({ field }) => (
            <FormItem>
              <FormLabel>درباره</FormLabel>
              <FormControl>
                <Textarea {...field} rows={4} />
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
        <Button type="submit" disabled={updateMutation.isPending}>
          ذخیره پروفایل
        </Button>
      </form>
    </Form>
  );
}
