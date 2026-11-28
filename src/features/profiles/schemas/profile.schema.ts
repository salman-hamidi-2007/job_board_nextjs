import { z } from "zod";

export const internProfileSchema = z.object({
  first_name: z.string().min(1, "نام الزامی است"),
  last_name: z.string().min(1, "نام خانوادگی الزامی است"),
  headline: z.string().max(200).optional().or(z.literal("")),
  about: z.string().max(5000).optional().or(z.literal("")),
  field_of_study: z.string().max(150).optional().or(z.literal("")),
  university: z.string().max(200).optional().or(z.literal("")),
  education_level: z.string().max(100).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  country: z.string().max(100).optional().or(z.literal("")),
  github_url: z.string().url("آدرس نامعتبر است").or(z.literal("")).optional(),
  linkedin_url: z.string().url("آدرس نامعتبر است").or(z.literal("")).optional(),
  website_url: z.string().url("آدرس نامعتبر است").or(z.literal("")).optional(),
  collaboration_type: z.enum(["internship", "full_time", "part_time", "project", "any", ""]),
  availability: z.enum(["available", "open", "unavailable"]),
  expected_salary_min: z.string().optional().or(z.literal("")),
  expected_salary_max: z.string().optional().or(z.literal("")),
  skills_text: z.string().optional().or(z.literal("")),
  soft_skills_text: z.string().optional().or(z.literal("")),
  languages_text: z.string().optional().or(z.literal("")),
});

export type InternProfileFormValues = z.infer<typeof internProfileSchema>;
