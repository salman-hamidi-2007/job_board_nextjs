"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { dashboardRoutes } from "@/constants/routes";
import {
  useCreateResumeMutation,
  useDeleteResumeMutation,
  useResumeDownloadLinkMutation,
  useResumesQuery,
} from "@/features/resumes/hooks/use-resumes";
import {
  resumeMetaSchema,
  type ResumeMetaFormValues,
} from "@/features/resumes/schemas/resume.schema";
import { getErrorMessage } from "@/lib/api/errors";
import { formatCsvList, parseCsvList } from "@/lib/utils/csv-list";
import { formatDate } from "@/lib/utils/format";

export function ResumeList() {
  const resumesQuery = useResumesQuery();
  const createMutation = useCreateResumeMutation();
  const deleteMutation = useDeleteResumeMutation();
  const downloadMutation = useResumeDownloadLinkMutation();

  const form = useForm<ResumeMetaFormValues>({
    resolver: zodResolver(resumeMetaSchema),
    defaultValues: {
      title: "",
      summary: "",
      skills_text: "",
      is_default: false,
    },
  });

  async function onCreate(values: ResumeMetaFormValues) {
    await createMutation.mutateAsync({
      title: values.title,
      summary: values.summary ?? "",
      skills: parseCsvList(values.skills_text),
      is_default: values.is_default,
    });
    form.reset({ title: "", summary: "", skills_text: "", is_default: false });
  }

  if (resumesQuery.isLoading) {
    return <LoadingState />;
  }

  if (resumesQuery.isError) {
    return <ErrorState description={getErrorMessage(resumesQuery.error)} />;
  }

  const resumes = resumesQuery.data ?? [];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>رزومه جدید</CardTitle>
          <CardDescription>
            عنوان و مهارت‌های اصلی را وارد کنید؛ جزئیات را بعداً تکمیل کنید.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onCreate)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عنوان</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="رزومه اصلی" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>خلاصه</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills_text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مهارت‌ها</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="React، Python" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={createMutation.isPending}>
                ساخت رزومه
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {resumes.length === 0 ? (
        <EmptyState
          title="هنوز رزومه‌ای ندارید"
          description="اولین رزومه را بسازید تا بتوانید درخواست بفرستید."
        />
      ) : (
        <div className="grid gap-4">
          {resumes.map((resume) => (
            <Card key={resume.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{resume.title}</CardTitle>
                  <CardDescription>
                    به‌روزرسانی: {formatDate(resume.updated_at)}
                    {resume.is_default ? " · پیش‌فرض" : ""}
                  </CardDescription>
                </div>
                {resume.is_default ? <Badge>پیش‌فرض</Badge> : null}
              </CardHeader>
              <CardContent className="space-y-3">
                {resume.summary ? (
                  <p className="text-sm text-muted-foreground">{resume.summary}</p>
                ) : null}
                {resume.skills.length > 0 ? (
                  <p className="text-sm text-muted-foreground">{formatCsvList(resume.skills)}</p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm">
                    <Link href={`${dashboardRoutes.intern.resumes}/${resume.id}`}>ویرایش</Link>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={downloadMutation.isPending}
                    onClick={() => downloadMutation.mutate(resume.id)}
                  >
                    دانلود
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={deleteMutation.isPending}
                    onClick={() => deleteMutation.mutate(resume.id)}
                  >
                    حذف
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
