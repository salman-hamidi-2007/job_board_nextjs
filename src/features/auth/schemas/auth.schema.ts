import { z } from "zod";

import { accountTypeSchema } from "@/schemas/common";

export const loginSchema = z.object({
  email: z.email({ error: "ایمیل معتبر وارد کنید." }),
  password: z.string().min(1, "رمز عبور الزامی است."),
});

export const registerSchema = z
  .object({
    email: z.email({ error: "ایمیل معتبر وارد کنید." }),
    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
    confirm_password: z.string().min(1, "تکرار رمز عبور الزامی است."),
    account_type: accountTypeSchema,
    first_name: z.string().min(1, "نام الزامی است.").max(150),
    last_name: z.string().min(1, "نام خانوادگی الزامی است.").max(150),
  })
  .refine((values) => values.password === values.confirm_password, {
    message: "رمز عبور و تکرار آن یکسان نیست.",
    path: ["confirm_password"],
  });

export const verifyEmailSchema = z.object({
  token: z.string().min(1, "توکن تأیید الزامی است."),
});

export const forgotPasswordSchema = z.object({
  email: z.email({ error: "ایمیل معتبر وارد کنید." }),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1, "توکن بازیابی الزامی است."),
    new_password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
    confirm_password: z.string().min(1, "تکرار رمز عبور الزامی است."),
  })
  .refine((values) => values.new_password === values.confirm_password, {
    message: "رمز عبور و تکرار آن یکسان نیست.",
    path: ["confirm_password"],
  });

export const resendVerificationSchema = z.object({
  email: z.email({ error: "ایمیل معتبر وارد کنید." }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type VerifyEmailFormValues = z.infer<typeof verifyEmailSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
export type ResendVerificationFormValues = z.infer<typeof resendVerificationSchema>;
