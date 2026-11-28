export type ReportTargetType = "opportunity" | "company" | "user" | "application";

export type ReportReason = "spam" | "fraud" | "inappropriate" | "misleading" | "other";

export interface CreateReportPayload {
  target_type: ReportTargetType;
  target_id: string;
  reason: ReportReason;
  details?: string;
}
