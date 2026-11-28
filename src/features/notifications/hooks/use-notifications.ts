"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { notificationService } from "@/features/notifications/services/notification.service";
import type { NotificationPreferencesUpdate } from "@/features/notifications/types/notification.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const notificationQueryKeys = {
  all: ["notifications"] as const,
  unread: ["notifications", "unread"] as const,
  preferences: ["notifications", "preferences"] as const,
};

export function useNotificationsQuery(enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.all,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => notificationService.list(),
  });
}

export function useUnreadCountQuery(enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.unread,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => notificationService.unreadCount(),
    staleTime: 30_000,
  });
}

export function useNotificationPreferencesQuery(enabled = true) {
  return useQuery({
    queryKey: notificationQueryKeys.preferences,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => notificationService.getPreferences(),
  });
}

export function useMarkNotificationsReadMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { ids?: number[]; all?: boolean }) =>
      notificationService.markRead(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: notificationQueryKeys.all });
      await queryClient.invalidateQueries({ queryKey: notificationQueryKeys.unread });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateNotificationPreferencesMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: NotificationPreferencesUpdate) =>
      notificationService.updatePreferences(payload),
    onSuccess: (prefs) => {
      queryClient.setQueryData(notificationQueryKeys.preferences, prefs);
      toast.success("تنظیمات اعلان ذخیره شد.");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useConnectTelegramMutation() {
  return useMutation({
    mutationFn: () => notificationService.connectTelegram(),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useDisconnectTelegramMutation() {
  return useMutation({
    mutationFn: () => notificationService.disconnectTelegram(),
    onSuccess: () => toast.success("اتصال تلگرام قطع شد."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
