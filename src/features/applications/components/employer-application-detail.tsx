"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { dashboardRoutes } from "@/constants/routes";
import {
  useAddApplicationNoteMutation,
  useApplicationInterviewsQuery,
  useApplicationNotesQuery,
  useCreateInterviewMutation,
} from "@/features/applications/hooks/use-employer-applications";
import {
  useApplicationHistoryQuery,
  useApplicationQuery,
} from "@/features/applications/hooks/use-applications";
import { applicationStatusLabels } from "@/features/applications/utils/labels";
import { useResumeDownloadLinkMutation } from "@/features/resumes/hooks/use-resumes";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

interface EmployerApplicationDetailProps {
  applicationId: number;
  backHref?: string;
}

function ResumeDownloadButton({ resumeId }: { resumeId: number }) {
  const downloadMutation = useResumeDownloadLinkMutation();
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      disabled={downloadMutation.isPending}
      onClick={() => downloadMutation.mutate(resumeId)}
    >
      دانلود رزومه
    </Button>
  );
}

export function EmployerApplicationDetail({
  applicationId,
  backHref = dashboardRoutes.employer.applications,
}: EmployerApplicationDetailProps) {
  const applicationQuery = useApplicationQuery(applicationId);
  const historyQuery = useApplicationHistoryQuery(applicationId);
  const notesQuery = useApplicationNotesQuery(applicationId);
  const interviewsQuery = useApplicationInterviewsQuery(applicationId);
  const addNoteMutation = useAddApplicationNoteMutation(applicationId);
  const createInterviewMutation = useCreateInterviewMutation(applicationId);

  const noteForm = useForm({ defaultValues: { body: "" } });
  const interviewForm = useForm({
    defaultValues: { scheduled_at: "", location_or_link: "", notes: "" },
  });

  if (applicationQuery.isLoading) {
    return <LoadingState />;
  }

  if (applicationQuery.isError || !applicationQuery.data) {
    return <ErrorState description={getErrorMessage(applicationQuery.error)} />;
  }

  const application = applicationQuery.data;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href={backHref}>بازگشت</Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
          <div>
            <CardTitle>{application.opportunity_title}</CardTitle>
            <p className="dir-ltr text-sm text-muted-foreground">{application.applicant_email}</p>
          </div>
          <Badge>{applicationStatusLabels[application.status]}</Badge>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <p>رزومه: {application.resume_title}</p>
            {application.resume ? <ResumeDownloadButton resumeId={application.resume} /> : null}
          </div>
          <p>تاریخ: {formatDate(application.created_at)}</p>
          {application.cover_letter ? (
            <p className="whitespace-pre-wrap text-muted-foreground">{application.cover_letter}</p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>یادداشت داخلی</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(notesQuery.data ?? []).map((note) => (
            <div key={note.id} className="rounded-lg border border-border p-3 text-sm">
              <p>{note.body}</p>
              <p className="text-xs text-muted-foreground">
                {note.author_email} · {formatDate(note.created_at)}
              </p>
            </div>
          ))}
          <Form {...noteForm}>
            <form
              className="space-y-3"
              onSubmit={noteForm.handleSubmit(async (values) => {
                await addNoteMutation.mutateAsync(values.body);
                noteForm.reset();
              })}
            >
              <FormField
                control={noteForm.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>یادداشت جدید</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={addNoteMutation.isPending}>
                افزودن یادداشت
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>مصاحبه‌ها</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(interviewsQuery.data ?? []).map((item) => (
            <div key={item.id} className="rounded-lg border border-border p-3 text-sm">
              <p className="font-medium">{formatDate(item.scheduled_at)}</p>
              <p className="text-muted-foreground">{item.location_or_link || "—"}</p>
              <Badge variant="secondary">{item.status}</Badge>
            </div>
          ))}
          <Form {...interviewForm}>
            <form
              className="grid gap-3 sm:grid-cols-2"
              onSubmit={interviewForm.handleSubmit(async (values) => {
                await createInterviewMutation.mutateAsync({
                  scheduled_at: new Date(values.scheduled_at).toISOString(),
                  location_or_link: values.location_or_link,
                  notes: values.notes,
                });
                interviewForm.reset();
              })}
            >
              <FormField
                control={interviewForm.control}
                name="scheduled_at"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>زمان</FormLabel>
                    <FormControl>
                      <Input {...field} type="datetime-local" className="dir-ltr" />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={interviewForm.control}
                name="location_or_link"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>محل / لینک</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="sm:col-span-2"
                disabled={createInterviewMutation.isPending}
              >
                زمان‌بندی مصاحبه
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تاریخچه وضعیت</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {(historyQuery.data ?? []).map((item) => (
            <div key={item.id} className="rounded-lg border border-border p-3 text-sm">
              <p className="font-medium">
                {applicationStatusLabels[item.to_status as keyof typeof applicationStatusLabels] ??
                  item.to_status}
              </p>
              <p className="text-muted-foreground">
                {formatDate(item.created_at)}
                {item.note ? ` · ${item.note}` : ""}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
