import type {
  MarkReadResponse,
  NotificationItem,
  NotificationPreferences,
  NotificationPreferencesUpdate,
  TelegramConnectResponse,
  UnreadCountResponse,
} from "@/features/notifications/types/notification.types";
import { apiRequest } from "@/lib/api/client";
import { asPartialRecord, readNumberField, readStringField } from "@/lib/api/normalize";
import { listQuery, normalizeList } from "@/lib/api/pagination";

function normalizeUnreadCount(raw: unknown): UnreadCountResponse {
  return { unread: readNumberField(raw, ["unread", "count"], 0) };
}

function normalizeMarkRead(raw: unknown): MarkReadResponse {
  return { updated: readNumberField(raw, ["updated", "count"], 0) };
}

function normalizeTelegramConnect(raw: unknown): TelegramConnectResponse {
  const record = asPartialRecord(raw);
  return {
    connect_token: readStringField(record, ["connect_token", "token"]),
    bot_username: readStringField(record, ["bot_username"]),
    deep_link: readStringField(record, ["deep_link", "url"]),
  };
}

export const notificationService = {
  async list() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/notifications/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<NotificationItem>(raw);
  },

  /** OpenAPI documents an empty body; tolerate number or `{ unread }`. */
  async unreadCount() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/notifications/unread-count/",
    });
    return normalizeUnreadCount(raw);
  },

  async markRead(payload: { ids?: number[]; all?: boolean } = {}) {
    const raw = await apiRequest<unknown>({
      method: "POST",
      url: "/notifications/mark-read/",
      data: payload,
    });
    return normalizeMarkRead(raw);
  },

  getPreferences() {
    return apiRequest<NotificationPreferences>({
      method: "GET",
      url: "/notifications/preferences/",
    });
  },

  updatePreferences(payload: NotificationPreferencesUpdate) {
    return apiRequest<NotificationPreferences>({
      method: "PATCH",
      url: "/notifications/preferences/",
      data: payload,
    });
  },

  async connectTelegram() {
    const raw = await apiRequest<unknown>({
      method: "POST",
      url: "/notifications/telegram/connect/",
    });
    return normalizeTelegramConnect(raw);
  },

  disconnectTelegram() {
    return apiRequest<void>({
      method: "POST",
      url: "/notifications/telegram/disconnect/",
    });
  },
};
