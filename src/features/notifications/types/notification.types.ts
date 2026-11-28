export type NotificationEventType =
  "match_recommendation" | "application_status" | "interview_invite" | "system";

export interface NotificationItem {
  id: number;
  event_type: NotificationEventType;
  event_id: string;
  title: string;
  body: string;
  data: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface NotificationPreferences {
  email_match: boolean;
  telegram_match: boolean;
  email_application_status: boolean;
  telegram_application_status: boolean;
  email_interview: boolean;
  telegram_interview: boolean;
  email_system: boolean;
  telegram_system: boolean;
  muted: boolean;
  min_match_score: number;
  max_messages_per_day: number;
  updated_at: string;
}

export type NotificationPreferencesUpdate = Partial<Omit<NotificationPreferences, "updated_at">>;

/** Runtime contracts — several notification endpoints omit response schemas in OpenAPI. */
export interface UnreadCountResponse {
  unread: number;
}

export interface MarkReadResponse {
  updated: number;
}

export interface TelegramConnectResponse {
  connect_token: string;
  bot_username: string;
  deep_link: string;
}
