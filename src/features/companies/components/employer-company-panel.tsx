"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateCompanyMutation,
  useMyCompaniesQuery,
  useSubmitCompanyMutation,
  useUpdateCompanyMutation,
  useUploadVerificationDocMutation,
  useVerificationDocsQuery,
} from "@/features/companies/hooks/use-employer-company";
import type { Company, CompanySize } from "@/features/companies/types/company.types";
import { companySizeLabels, companyStatusLabels } from "@/features/companies/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export function EmployerCompanyPanel() {
  const companiesQuery = useMyCompaniesQuery();
  const createMutation = useCreateCompanyMutation();
  const submitMutation = useSubmitCompanyMutation();

  if (companiesQuery.isLoading) {
    return <LoadingState />;
  }

  if (companiesQuery.isError) {
    return <ErrorState description={getErrorMessage(companiesQuery.error)} />;
  }

  const companies = companiesQuery.data ?? [];
  const primary = companies[0];

  if (!primary) {
    return (
      <CreateCompanyForm
        onCreate={(payload) => createMutation.mutateAsync(payload)}
        pending={createMutation.isPending}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
          <div>
            <CardTitle>{primary.name}</CardTitle>
            <CardDescription>{primary.slug}</CardDescription>
          </div>
          <Badge>{companyStatusLabels[primary.status]}</Badge>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p className="text-muted-foreground">{primary.description || "بدون توضیحات"}</p>
          <p>
            انتشار فرصت:{" "}
            {primary.can_publish_opportunities ? "مجاز" : "پس از تأیید شرکت فعال می‌شود"}
          </p>
          {primary.rejection_reason ? (
            <p className="text-destructive">دلیل رد: {primary.rejection_reason}</p>
          ) : null}
          {primary.status === "draft" || primary.status === "needs_correction" ? (
            <Button
              type="button"
              disabled={submitMutation.isPending}
              onClick={() => submitMutation.mutate(primary.id)}
            >
              ارسال برای بررسی
            </Button>
          ) : null}
        </CardContent>
      </Card>

      <EditCompanyForm company={primary} />
      <VerificationDocsPanel companyId={primary.id} />
    </div>
  );
}

function VerificationDocsPanel({ companyId }: { companyId: number }) {
  const docsQuery = useVerificationDocsQuery(companyId);
  const uploadMutation = useUploadVerificationDocMutation(companyId);
  const [label, setLabel] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  return (
    <Card>
      <CardHeader>
        <CardTitle>مدارک تأیید</CardTitle>
        <CardDescription>لینک مدرک (URL) و برچسب را برای بررسی ادمین ثبت کنید.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            uploadMutation.mutate(
              { label: label.trim() || undefined, file: fileUrl.trim() },
              {
                onSuccess: () => {
                  setLabel("");
                  setFileUrl("");
                },
              },
            );
          }}
        >
          <Input
            placeholder="برچسب (اختیاری)"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
          <Input
            className="dir-ltr"
            placeholder="https://..."
            value={fileUrl}
            onChange={(event) => setFileUrl(event.target.value)}
            required
          />
          <Button type="submit" className="sm:col-span-2" disabled={uploadMutation.isPending}>
            افزودن مدرک
          </Button>
        </form>
        {docsQuery.isLoading ? <LoadingState /> : null}
        {(docsQuery.data ?? []).map((doc) => (
          <div key={doc.id} className="rounded-md border border-border px-3 py-2 text-sm">
            <p>{doc.label || "مدرک"}</p>
            <a
              className="dir-ltr text-xs text-primary underline"
              href={doc.file}
              target="_blank"
              rel="noreferrer"
            >
              {doc.file}
            </a>
            <p className="text-xs text-muted-foreground">{formatDate(doc.created_at)}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CreateCompanyForm({
  onCreate,
  pending,
}: {
  onCreate: (payload: {
    name: string;
    description?: string;
    city?: string;
    website?: string;
  }) => Promise<unknown>;
  pending: boolean;
}) {
  const form = useForm({
    defaultValues: { name: "", description: "", city: "", website: "" },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>ایجاد شرکت</CardTitle>
        <CardDescription>
          برای انتشار فرصت ابتدا شرکت را بسازید و برای تأیید بفرستید.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            className="space-y-4"
            onSubmit={form.handleSubmit(async (values) => {
              await onCreate({
                name: values.name,
                description: values.description,
                city: values.city,
                website: values.website,
              });
              form.reset();
            })}
          >
            <FormField
              control={form.control}
              name="name"
              rules={{ required: "نام شرکت الزامی است" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام شرکت</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>شهر</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>وب‌سایت</FormLabel>
                  <FormControl>
                    <Input {...field} className="dir-ltr" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>توضیحات</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={pending}>
              ایجاد شرکت
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function EditCompanyForm({ company }: { company: Company }) {
  const updateMutation = useUpdateCompanyMutation(company.id);
  const form = useForm({
    values: {
      name: company.name,
      trade_name: company.trade_name,
      industry: company.industry,
      size: (company.size || "1-10") as Exclude<CompanySize, "">,
      city: company.city,
      country: company.country,
      website: company.website,
      contact_email: company.contact_email,
      contact_phone: company.contact_phone,
      description: company.description,
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>ویرایش شرکت</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={form.handleSubmit(async (values) => {
              await updateMutation.mutateAsync(values);
            })}
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="trade_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام تجاری</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>صنعت</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="size"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اندازه</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(companySizeLabels).map(([value, label]) => (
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
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>شهر</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>وب‌سایت</FormLabel>
                  <FormControl>
                    <Input {...field} className="dir-ltr" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>توضیحات</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" className="sm:col-span-2" disabled={updateMutation.isPending}>
              ذخیره تغییرات
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export function PrimaryCompanyEmpty() {
  return <EmptyState title="شرکتی ندارید" description="از بخش شرکت یک سازمان بسازید." />;
}
