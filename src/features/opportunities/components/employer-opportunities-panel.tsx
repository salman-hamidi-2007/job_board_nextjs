"use client";

import { useForm } from "react-hook-form";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useChangeOpportunityStatusMutation,
  useCompanyOpportunitiesQuery,
  useCreateOpportunityMutation,
  usePublishOpportunityMutation,
  useSubmitOpportunityMutation,
} from "@/features/opportunities/hooks/use-employer-opportunities";
import { opportunityTypeLabels, remoteTypeLabels } from "@/features/opportunities/utils/labels";
import { useActiveCompany } from "@/features/organization/context/company-workspace";
import { getErrorMessage } from "@/lib/api/errors";
import { parseCsvList } from "@/lib/utils/csv-list";
import type { OpportunityType } from "@/types/api";

const opportunityStatusLabels: Record<string, string> = {
  draft: "پیش‌نویس",
  pending_review: "در انتظار بررسی",
  published: "منتشرشده",
  paused: "متوقف",
  closed: "بسته",
  archived: "بایگانی",
};

export function EmployerOpportunitiesPanel() {
  const { company, companyId, canManageListings, isLoading: companyLoading } = useActiveCompany();
  const opportunitiesQuery = useCompanyOpportunitiesQuery(companyId, companyId > 0);
  const createMutation = useCreateOpportunityMutation(companyId);
  const submitMutation = useSubmitOpportunityMutation(companyId);
  const publishMutation = usePublishOpportunityMutation(companyId);
  const statusMutation = useChangeOpportunityStatusMutation(companyId);

  const form = useForm({
    defaultValues: {
      title: "",
      opportunity_type: "internship" as OpportunityType,
      description: "",
      requirements: "",
      location: "",
      skill_names: "",
      capacity: "1",
    },
  });

  if (companyLoading) {
    return <LoadingState />;
  }

  if (!company) {
    return <EmptyState title="ابتدا شرکت بسازید" description="از بخش شرکت شروع کنید." />;
  }

  return (
    <div className="space-y-6">
      {!company.can_publish_opportunities ? (
        <p className="rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
          تا تأیید شرکت، ارسال/انتشار فرصت ممکن نیست (وضعیت فعلی: {company.status}).
        </p>
      ) : null}

      {canManageListings ? (
        <Card>
          <CardHeader>
            <CardTitle>فرصت جدید</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                className="grid gap-3 sm:grid-cols-2"
                onSubmit={form.handleSubmit(async (values) => {
                  await createMutation.mutateAsync({
                    title: values.title,
                    opportunity_type: values.opportunity_type,
                    description: values.description,
                    requirements: values.requirements,
                    location: values.location,
                    capacity: Number(values.capacity) || 1,
                    skill_names: parseCsvList(values.skill_names),
                    experience_level: "intern",
                    remote_type: "hybrid",
                    employment_type: "internship",
                  });
                  form.reset({
                    title: "",
                    opportunity_type: "internship",
                    description: "",
                    requirements: "",
                    location: "",
                    skill_names: "",
                    capacity: "1",
                  });
                })}
              >
                <FormField
                  control={form.control}
                  name="title"
                  rules={{ required: "عنوان الزامی است" }}
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>عنوان</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="opportunity_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>نوع</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(opportunityTypeLabels).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>محل</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="skill_names"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>مهارت‌ها</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Python، React" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>شرح</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={3} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="sm:col-span-2" disabled={createMutation.isPending}>
                  ایجاد فرصت
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : null}

      {opportunitiesQuery.isLoading ? <LoadingState /> : null}
      {opportunitiesQuery.isError ? (
        <ErrorState description={getErrorMessage(opportunitiesQuery.error)} />
      ) : null}
      {!opportunitiesQuery.isLoading && (opportunitiesQuery.data ?? []).length === 0 ? (
        <EmptyState title="فرصتی ثبت نشده" />
      ) : (
        <div className="grid gap-4">
          {(opportunitiesQuery.data ?? []).map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {opportunityTypeLabels[item.opportunity_type]} ·{" "}
                    {remoteTypeLabels[item.remote_type]}
                  </p>
                </div>
                <Badge>{opportunityStatusLabels[item.status] ?? item.status}</Badge>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {item.location || "نامشخص"}
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                {item.status === "draft" ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={submitMutation.isPending}
                    onClick={() => submitMutation.mutate(item.id)}
                  >
                    ارسال برای بررسی
                  </Button>
                ) : null}
                {item.status === "pending_review" || item.status === "paused" ? (
                  <Button
                    type="button"
                    size="sm"
                    disabled={publishMutation.isPending}
                    onClick={() => publishMutation.mutate(item.id)}
                  >
                    انتشار
                  </Button>
                ) : null}
                {item.status === "published" ? (
                  <>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={statusMutation.isPending}
                      onClick={() =>
                        statusMutation.mutate({ opportunityId: item.id, status: "paused" })
                      }
                    >
                      توقف
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={statusMutation.isPending}
                      onClick={() =>
                        statusMutation.mutate({ opportunityId: item.id, status: "closed" })
                      }
                    >
                      بستن
                    </Button>
                  </>
                ) : null}
                {item.status === "closed" || item.status === "paused" ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={statusMutation.isPending}
                    onClick={() =>
                      statusMutation.mutate({ opportunityId: item.id, status: "archived" })
                    }
                  >
                    بایگانی
                  </Button>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
