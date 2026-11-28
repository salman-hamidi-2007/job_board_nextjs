"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { dashboardRoutes } from "@/constants/routes";
import { useApplyMutation } from "@/features/applications/hooks/use-applications";
import { applySchema, type ApplyFormValues } from "@/features/applications/schemas/apply.schema";
import { useResumesQuery } from "@/features/resumes/hooks/use-resumes";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";
import { useState } from "react";

interface ApplyDialogProps {
  opportunityId: number;
  opportunityTitle: string;
  triggerLabel?: string;
}

export function ApplyDialog({
  opportunityId,
  opportunityTitle,
  triggerLabel = "ارسال درخواست",
}: ApplyDialogProps) {
  const [open, setOpen] = useState(false);
  const resumesQuery = useResumesQuery();
  const applyMutation = useApplyMutation();
  const defaultResume =
    resumesQuery.data?.find((item) => item.is_default) ?? resumesQuery.data?.[0];

  const form = useForm<ApplyFormValues>({
    resolver: zodResolver(applySchema),
    values: {
      resume_id: defaultResume ? String(defaultResume.id) : "",
      cover_letter: "",
    },
  });

  async function onSubmit(values: ApplyFormValues) {
    try {
      await applyMutation.mutateAsync({
        opportunity_id: opportunityId,
        resume_id: Number(values.resume_id),
        cover_letter: values.cover_letter ?? "",
      });
      setOpen(false);
      form.reset({ resume_id: values.resume_id, cover_letter: "" });
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors(error.fieldErrors, form.setError);
        form.setError("root", { message: error.message });
        return;
      }
      form.setError("root", { message: getErrorMessage(error) });
    }
  }

  const resumes = resumesQuery.data ?? [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button">{triggerLabel}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>درخواست برای {opportunityTitle}</DialogTitle>
          <DialogDescription>رزومه و نامه همراه را انتخاب کنید.</DialogDescription>
        </DialogHeader>

        {resumes.length === 0 ? (
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>برای ارسال درخواست ابتدا یک رزومه بسازید.</p>
            <Button asChild variant="outline">
              <Link href={dashboardRoutes.intern.resumes}>رفتن به رزومه‌ها</Link>
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="resume_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رزومه</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="انتخاب رزومه" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {resumes.map((resume) => (
                          <SelectItem key={resume.id} value={String(resume.id)}>
                            {resume.title}
                            {resume.is_default ? " (پیش‌فرض)" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cover_letter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نامه همراه</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {form.formState.errors.root ? (
                <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
              ) : null}
              <Button type="submit" className="w-full" disabled={applyMutation.isPending}>
                {applyMutation.isPending ? "در حال ارسال..." : "ارسال"}
              </Button>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
