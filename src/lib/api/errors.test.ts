import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { describe, expect, it } from "vitest";

import { ApiError, getErrorMessage, toApiError } from "@/lib/api/errors";

function axiosError(status: number | null, data?: unknown, code?: string): AxiosError<unknown> {
  const config = { headers: {} } as InternalAxiosRequestConfig;
  if (status === null) {
    return new AxiosError("request failed", code, config);
  }

  return AxiosError.from(
    new Error("request failed"),
    code,
    config,
    {},
    {
      status,
      data,
      statusText: "Error",
      headers: {},
      config,
    },
  );
}

describe("toApiError", () => {
  it("passes through ApiError instances", () => {
    const original = new ApiError({
      code: "forbidden",
      status: 403,
      message: "اجازه دسترسی به این بخش را ندارید.",
    });
    expect(toApiError(original)).toBe(original);
  });

  it("maps HTTP statuses to codes and Persian fallbacks", () => {
    expect(toApiError(axiosError(401)).code).toBe("unauthorized");
    expect(toApiError(axiosError(401)).message).toContain("نشست");
    expect(toApiError(axiosError(403)).code).toBe("forbidden");
    expect(toApiError(axiosError(404)).code).toBe("not_found");
    expect(toApiError(axiosError(429)).code).toBe("rate_limited");
    expect(toApiError(axiosError(500)).code).toBe("server_error");
  });

  it("prefers API detail messages", () => {
    const error = toApiError(axiosError(400, { detail: "ایمیل نامعتبر است." }));
    expect(error.message).toBe("ایمیل نامعتبر است.");
  });

  it("treats field errors on 400 as validation_error", () => {
    const error = toApiError(axiosError(400, { email: ["الزامی است."] }));
    expect(error.code).toBe("validation_error");
    expect(error.fieldErrors?.email).toEqual(["الزامی است."]);
  });

  it("maps network and timeout errors", () => {
    expect(toApiError(axiosError(null, undefined, "ECONNABORTED")).code).toBe("timeout");
    expect(toApiError(axiosError(null)).code).toBe("network_error");
  });

  it("maps unknown non-axios values", () => {
    const error = toApiError(new Error("boom"));
    expect(error.code).toBe("unknown");
    expect(getErrorMessage(error)).toContain("خطایی رخ داد");
  });
});
