import { z } from "zod";

export const resumeMetaSchema = z.object({
  title: z.string().min(1, "عنوان رزومه الزامی است"),
  summary: z.string().optional().or(z.literal("")),
  skills_text: z.string().optional().or(z.literal("")),
  is_default: z.boolean(),
});

export type ResumeMetaFormValues = z.infer<typeof resumeMetaSchema>;

export const educationSchema = z.object({
  school: z.string().min(1, "نام مدرسه/دانشگاه الزامی است"),
  degree: z.string().optional().or(z.literal("")),
  field_of_study: z.string().optional().or(z.literal("")),
  start_date: z.string().optional().or(z.literal("")),
  end_date: z.string().optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
});

export type EducationFormValues = z.infer<typeof educationSchema>;

export const experienceSchema = z.object({
  company: z.string().min(1, "نام شرکت الزامی است"),
  title: z.string().min(1, "عنوان شغلی الزامی است"),
  start_date: z.string().optional().or(z.literal("")),
  end_date: z.string().optional().or(z.literal("")),
  is_current: z.boolean(),
  description: z.string().optional().or(z.literal("")),
});

export type ExperienceFormValues = z.infer<typeof experienceSchema>;

export const projectSchema = z.object({
  name: z.string().min(1, "نام پروژه الزامی است"),
  url: z.string().url("آدرس نامعتبر است").or(z.literal("")).optional(),
  description: z.string().optional().or(z.literal("")),
  technologies_text: z.string().optional().or(z.literal("")),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const certificateSchema = z.object({
  name: z.string().min(1, "نام گواهی الزامی است"),
  issuer: z.string().optional().or(z.literal("")),
  issue_date: z.string().optional().or(z.literal("")),
  credential_url: z.string().url("آدرس نامعتبر است").or(z.literal("")).optional(),
});

export type CertificateFormValues = z.infer<typeof certificateSchema>;
