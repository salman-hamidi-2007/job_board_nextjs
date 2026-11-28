import { describe, expect, it } from "vitest";

import { isLoginRequires2fa, type LoginResponse } from "@/features/auth/types/auth.types";

describe("isLoginRequires2fa", () => {
  it("detects challenge responses", () => {
    const challenge: LoginResponse = { requires_2fa: true, temp_token: "abc" };
    expect(isLoginRequires2fa(challenge)).toBe(true);
  });

  it("rejects normal logins", () => {
    const success = {
      access: "a",
      email_verified: true,
      user: {
        id: 1,
        email: "a@b.c",
        first_name: "",
        last_name: "",
        account_type: "intern" as const,
        status: "active" as const,
        date_joined: "",
      },
    };
    expect(isLoginRequires2fa(success)).toBe(false);
  });
});
