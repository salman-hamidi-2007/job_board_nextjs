"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  useConnectTelegramMutation,
  useDisconnectTelegramMutation,
  useMarkNotificationsReadMutation,
  useNotificationPreferencesQuery,
  useNotificationsQuery,
  useUpdateNotificationPreferencesMutation,
} from "@/features/notifications/hooks/use-notifications";
import type { NotificationPreferences } from "@/features/notifications/types/notification.types";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

const eventTypeLabels = {
  match_recommendation: "پیشنهاد تطبیق",
  application_status: "وضعیت درخواست",
  interview_invite: "دعوت مصاحبه",
  system: "سیستم",
} as const;

type PrefForm = Omit<NotificationPreferences, "updated_at">;

export function NotificationsPanel() {
  const notificationsQuery = useNotificationsQuery();
  const preferencesQuery = useNotificationPreferencesQuery();
  const markReadMutation = useMarkNotificationsReadMutation();
  const updatePrefsMutation = useUpdateNotificationPreferencesMutation();
  const connectTelegramMutation = useConnectTelegramMutation();
  const disconnectTelegramMutation = useDisconnectTelegramMutation();

  const form = useForm<PrefForm>({
    defaultValues: {
      email_match: true,
      telegram_match: true,
      email_application_status: true,
      telegram_application_status: true,
      email_interview: true,
      telegram_interview: true,
      email_system: true,
      telegram_system: false,
      muted: false,
      min_match_score: 40,
      max_messages_per_day: 20,
    },
  });

  useEffect(() => {
    if (!preferencesQuery.data) {
      return;
    }
    form.reset({
      email_match: preferencesQuery.data.email_match,
      telegram_match: preferencesQuery.data.telegram_match,
      email_application_status: preferencesQuery.data.email_application_status,
      telegram_application_status: preferencesQuery.data.telegram_application_status,
      email_interview: preferencesQuery.data.email_interview,
      telegram_interview: preferencesQuery.data.telegram_interview,
      email_system: preferencesQuery.data.email_system,
      telegram_system: preferencesQuery.data.telegram_system,
      muted: preferencesQuery.data.muted,
      min_match_score: preferencesQuery.data.min_match_score,
      max_messages_per_day: preferencesQuery.data.max_messages_per_day,
    });
  }, [form, preferencesQuery.data]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={markReadMutation.isPending}
          onClick={() => markReadMutation.mutate({ all: true })}
        >
          خواندن همه
        </Button>
      </div>

      {notificationsQuery.isLoading ? <LoadingState /> : null}
      {notificationsQuery.isError ? (
        <ErrorState description={getErrorMessage(notificationsQuery.error)} />
      ) : null}

      {!notificationsQuery.isLoading &&
      !notificationsQuery.isError &&
      (notificationsQuery.data ?? []).length === 0 ? (
        <EmptyState title="اعلانی ندارید" />
      ) : (
        <div className="grid gap-3">
          {(notificationsQuery.data ?? []).map((item) => (
            <Card key={item.id} className={item.is_read ? "opacity-80" : undefined}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>{formatDate(item.created_at)}</CardDescription>
                </div>
                <Badge variant={item.is_read ? "secondary" : "default"}>
                  {eventTypeLabels[item.event_type] ?? item.event_type}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>{item.body}</p>
                {!item.is_read ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={markReadMutation.isPending}
                    onClick={() => markReadMutation.mutate({ ids: [item.id] })}
                  >
                    علامت به‌عنوان خوانده‌شده
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>تنظیمات اعلان</CardTitle>
          <CardDescription>کانال‌ها و حداقل امتیاز تطبیق را مدیریت کنید.</CardDescription>
        </CardHeader>
        <CardContent>
          {preferencesQuery.isLoading ? (
            <LoadingState />
          ) : preferencesQuery.isError ? (
            <ErrorState description={getErrorMessage(preferencesQuery.error)} />
          ) : (
            <Form {...form}>
              <form
                className="space-y-4"
                onSubmit={form.handleSubmit(async (values) => {
                  await updatePrefsMutation.mutateAsync(values);
                })}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["email_match", "ایمیل پیشنهادها"],
                      ["telegram_match", "تلگرام پیشنهادها"],
                      ["email_application_status", "ایمیل وضعیت درخواست"],
                      ["telegram_application_status", "تلگرام وضعیت درخواست"],
                      ["email_interview", "ایمیل مصاحبه"],
                      ["telegram_interview", "تلگرام مصاحبه"],
                      ["email_system", "ایمیل سیستم"],
                      ["telegram_system", "تلگرام سیستم"],
                      ["muted", "بی‌صدا کردن همه"],
                    ] as const
                  ).map(([name, label]) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name}
                      render={({ field }) => (
                        <FormItem className="flex items-center gap-2 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={Boolean(field.value)}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel>{label}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="min_match_score"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>حداقل امتیاز تطبیق</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="dir-ltr"
                            value={field.value}
                            onChange={(event) => field.onChange(Number(event.target.value))}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="max_messages_per_day"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>سقف پیام روزانه</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="dir-ltr"
                            value={field.value}
                            onChange={(event) => field.onChange(Number(event.target.value))}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" disabled={updatePrefsMutation.isPending}>
                  ذخیره تنظیمات
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>اتصال تلگرام</CardTitle>
          <CardDescription>
            توکن اتصال را از Backend بگیرید. اگر bot_username تنظیم شده باشد، deep link هم نمایش
            داده می‌شود.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={connectTelegramMutation.isPending}
              onClick={() => connectTelegramMutation.mutate()}
            >
              دریافت توکن اتصال
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={disconnectTelegramMutation.isPending}
              onClick={() => disconnectTelegramMutation.mutate()}
            >
              قطع اتصال
            </Button>
          </div>
          {connectTelegramMutation.data ? (
            <div className="space-y-1 rounded-lg border border-border p-3 text-sm">
              <p className="dir-ltr font-mono text-xs">
                {connectTelegramMutation.data.connect_token}
              </p>
              {connectTelegramMutation.data.deep_link ? (
                <a
                  className="text-primary hover:underline"
                  href={connectTelegramMutation.data.deep_link}
                  target="_blank"
                  rel="noreferrer"
                >
                  باز کردن در تلگرام
                </a>
              ) : (
                <p className="text-muted-foreground">
                  bot_username در Backend خالی است؛ deep link در دسترس نیست.
                </p>
              )}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
