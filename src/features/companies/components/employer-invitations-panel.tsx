"use client";

import { useForm } from "react-hook-form";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  useCompanyInvitationsQuery,
  useInviteMemberMutation,
} from "@/features/companies/hooks/use-employer-company";
import type { CompanyMemberRole } from "@/features/companies/types/company.types";
import { invitationStatusLabels, memberRoleLabels } from "@/features/companies/utils/labels";
import { useActiveCompany } from "@/features/organization/context/company-workspace";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export function EmployerInvitationsPanel() {
  const { companyId, canManageMembers, isLoading: companyLoading } = useActiveCompany();
  const invitationsQuery = useCompanyInvitationsQuery(companyId, companyId > 0);
  const inviteMutation = useInviteMemberMutation(companyId);
  const form = useForm<{ email: string; role: CompanyMemberRole }>({
    defaultValues: { email: "", role: "member" },
  });

  if (companyLoading) {
    return <LoadingState />;
  }

  if (!companyId) {
    return <EmptyState title="ابتدا یک شرکت بسازید" />;
  }

  return (
    <div className="space-y-6">
      {canManageMembers ? (
        <Card>
          <CardHeader>
            <CardTitle>دعوت عضو جدید</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                className="grid gap-3 sm:grid-cols-[1fr_160px_auto]"
                onSubmit={form.handleSubmit(async (values) => {
                  await inviteMutation.mutateAsync(values);
                  form.reset({ email: "", role: "member" });
                })}
              >
                <FormField
                  control={form.control}
                  name="email"
                  rules={{ required: "ایمیل الزامی است" }}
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
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>نقش</FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(memberRoleLabels).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <div className="flex items-end">
                  <Button type="submit" disabled={inviteMutation.isPending}>
                    ارسال دعوت
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : (
        <EmptyState title="فقط مدیران می‌توانند دعوت بفرستند" />
      )}

      {invitationsQuery.isLoading ? <LoadingState /> : null}
      {invitationsQuery.isError ? (
        <ErrorState description={getErrorMessage(invitationsQuery.error)} />
      ) : null}
      {!invitationsQuery.isLoading && (invitationsQuery.data ?? []).length === 0 ? (
        <EmptyState title="دعوت‌نامه‌ای ثبت نشده" />
      ) : (
        <div className="grid gap-3">
          {(invitationsQuery.data ?? []).map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center justify-between gap-3 py-4 text-sm">
                <div>
                  <p className="dir-ltr font-medium">{item.email}</p>
                  <p className="text-muted-foreground">
                    {memberRoleLabels[item.role]} · {formatDate(item.created_at)}
                  </p>
                </div>
                <Badge variant="secondary">{invitationStatusLabels[item.status]}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
