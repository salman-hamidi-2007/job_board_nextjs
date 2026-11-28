import type { AxiosError } from "axios";

import type { ApiErrorCode, ApiErrorShape, ApiFieldErrors } from "@/types/api";

const GENERIC_ERROR_MESSAGE = "خطایی رخ داد. لطفاً دوباره تلاش کنید.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeFieldErrors(payload: unknown): ApiFieldErrors | undefined {
  if (!isRecord(payload)) {
    return undefined;
  }

  const candidate = payload.errors ?? payload;
  if (!isRecord(candidate)) {
    return undefined;
  }

  const fieldErrors: ApiFieldErrors = {};

  for (const [key, value] of Object.entries(candidate)) {
    if (key === "detail" || key === "message" || key === "non_field_errors") {
      continue;
    }

    if (typeof value === "string") {
      fieldErrors[key] = value;
      continue;
    }

    if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
      fieldErrors[key] = value;
    }
  }

  return Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined;
}

function extractMessage(payload: unknown, fallback: string): string {
  if (!isRecord(payload)) {
    return fallback;
  }

  const detail = payload.detail;
  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }

  if (Array.isArray(detail) && detail.every((item) => typeof item === "string")) {
    return detail.join(" ");
  }

  const message = payload.message;
  if (typeof message === "string" && message.trim()) {
    return message;
  }

  const nonField = payload.non_field_errors;
  if (Array.isArray(nonField) && nonField.every((item) => typeof item === "string")) {
    return nonField.join(" ");
  }

  return fallback;
}

function mapStatusToCode(status: number | null): ApiErrorCode {
  switch (status) {
    case 400:
      return "bad_request";
    case 401:
      return "unauthorized";
    case 403:
      return "forbidden";
    case 404:
      return "not_found";
    case 409:
      return "conflict";
    case 422:
      return "validation_error";
    case 429:
      return "rate_limited";
    default:
      if (status !== null && status >= 500) {
        return "server_error";
      }
      return "unknown";
  }
}

const userFacingMessages: Record<ApiErrorCode, string> = {
  bad_request: "درخواست نامعتبر است.",
  unauthorized: "نشست شما منقضی شده است. دوباره وارد شوید.",
  forbidden: "اجازه دسترسی به این بخش را ندارید.",
  not_found: "مورد درخواستی پیدا نشد.",
  conflict: "این عملیات با وضعیت فعلی در تضاد است.",
  validation_error: "اطلاعات واردشده معتبر نیست.",
  rate_limited: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.",
  server_error: "خطای سرور رخ داد. لطفاً بعداً تلاش کنید.",
  network_error: "ارتباط با سرور برقرار نشد.",
  timeout: "زمان پاسخ‌گویی سرور به پایان رسید.",
  unknown: GENERIC_ERROR_MESSAGE,
};

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | null;
  readonly fieldErrors?: ApiFieldErrors;
  readonly details?: unknown;

  constructor(shape: ApiErrorShape) {
    super(shape.message);
    this.name = "ApiError";
    this.code = shape.code;
    this.status = shape.status;
    this.fieldErrors = shape.fieldErrors;
    this.details = shape.details;
  }

  toJSON(): ApiErrorShape {
    return {
      code: this.code,
      status: this.status,
      message: this.message,
      fieldErrors: this.fieldErrors,
      details: this.details,
    };
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (!isAxiosError(error)) {
    return new ApiError({
      code: "unknown",
      status: null,
      message: GENERIC_ERROR_MESSAGE,
      details: error,
    });
  }

  if (error.code === "ECONNABORTED") {
    return new ApiError({
      code: "timeout",
      status: null,
      message: userFacingMessages.timeout,
    });
  }

  if (!error.response) {
    return new ApiError({
      code: "network_error",
      status: null,
      message: userFacingMessages.network_error,
    });
  }

  const status = error.response.status;
  const payload = error.response.data;
  const code =
    status === 400 && normalizeFieldErrors(payload) ? "validation_error" : mapStatusToCode(status);

  return new ApiError({
    code,
    status,
    message: extractMessage(payload, userFacingMessages[code]),
    fieldErrors: normalizeFieldErrors(payload),
    details: payload,
  });
}

function isAxiosError(error: unknown): error is AxiosError<unknown> {
  return (
    typeof error === "object" &&
    error !== null &&
    "isAxiosError" in error &&
    (error as AxiosError).isAxiosError === true
  );
}

export function getErrorMessage(error: unknown): string {
  return toApiError(error).message;
}
