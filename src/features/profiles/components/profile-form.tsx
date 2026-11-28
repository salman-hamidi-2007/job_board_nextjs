"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateInternProfileMutation } from "@/features/profiles/hooks/use-intern-profile";
import {
  internProfileSchema,
  type InternProfileFormValues,
} from "@/features/profiles/schemas/profile.schema";
import type { InternProfile } from "@/features/profiles/types/profile.types";
import { availabilityLabels, collaborationTypeLabels } from "@/features/profiles/utils/labels";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { applyApiFieldErrors } from "@/lib/forms/apply-api-field-errors";
import {
  formatCsvList,
  formatLanguagesText,
  optionalNumber,
  parseCsvList,
  parseLanguagesText,
} from "@/lib/utils/csv-list";

interface ProfileFormProps {
  profile: InternProfile;
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const updateMutation = useUpdateInternProfileMutation();
  const form = useForm<InternProfileFormValues>({
    resolver: zodResolver(internProfileSchema),
    defaultValues: toFormValues(profile),
  });

  useEffect(() => {
    form.reset(toFormValues(profile));
  }, [form, profile]);

  async function onSubmit(values: InternProfileFormValues) {
    try {
      await updateMutation.mutateAsync({
        first_name: values.first_name,
        last_name: values.last_name,
        headline: values.headline ?? "",
        about: values.about ?? "",
        field_of_study: values.field_of_study ?? "",
        university: values.university ?? "",
        education_level: values.education_level ?? "",
        city: values.city ?? "",
        country: values.country ?? "",
        github_url: values.github_url ?? "",
        linkedin_url: values.linkedin_url ?? "",
        website_url: values.website_url ?? "",
        collaboration_type: values.collaboration_type || "any",
        availability: values.availability,
        expected_salary_min: optionalNumber(values.expected_salary_min),
        expected_salary_max: optionalNumber(values.expected_salary_max),
        skills: parseCsvList(values.skills_text),
        soft_skills: parseCsvList(values.soft_skills_text),
        languages: parseLanguagesText(values.languages_text),
      });
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors(error.fieldErrors, form.setError);
        form.setError("root", { message: error.message });
        return;
      }
      form.setError("root", { message: getErrorMessage(error) });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نام</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نام خانوادگی</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="headline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>عنوان حرفه‌ای</FormLabel>
              <FormControl>
                <Input {...field} placeholder="مثلاً کارآموز فرانت‌اند" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="about"
          render={({ field }) => (
            <FormItem>
              <FormLabel>درباره من</FormLabel>
              <FormControl>
                <Textarea {...field} rows={4} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="field_of_study"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رشته تحصیلی</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="university"
            render={({ field }) => (
              <FormItem>
                <FormLabel>دانشگاه</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="education_level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>مقطع</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="کارشناسی" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>شهر</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>کشور</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="availability"
            render={({ field }) => (
              <FormItem>
                <FormLabel>وضعیت آمادگی</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Object.entries(availabilityLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="collaboration_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع همکاری مطلوب</FormLabel>
                <Select value={field.value || "any"} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Object.entries(collaborationTypeLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="expected_salary_min"
            render={({ field }) => (
              <FormItem>
                <FormLabel>حداقل حقوق مورد انتظار</FormLabel>
                <FormControl>
                  <Input {...field} type="number" className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="expected_salary_max"
            render={({ field }) => (
              <FormItem>
                <FormLabel>حداکثر حقوق مورد انتظار</FormLabel>
                <FormControl>
                  <Input {...field} type="number" className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4">
          <FormField
            control={form.control}
            name="github_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>GitHub</FormLabel>
                <FormControl>
                  <Input {...field} className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="linkedin_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>LinkedIn</FormLabel>
                <FormControl>
                  <Input {...field} className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="website_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>وب‌سایت</FormLabel>
                <FormControl>
                  <Input {...field} className="dir-ltr" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="skills_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>مهارت‌ها</FormLabel>
              <FormControl>
                <Textarea {...field} rows={2} placeholder="React، TypeScript، Django" />
              </FormControl>
              <FormDescription>با ویرگول جدا کنید.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="soft_skills_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>مهارت‌های نرم</FormLabel>
              <FormControl>
                <Textarea {...field} rows={2} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="languages_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>زبان‌ها</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={3}
                  placeholder={"fa,native\nen,b2"}
                  className="dir-ltr"
                />
              </FormControl>
              <FormDescription>هر خط: کد زبان،سطح</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.formState.errors.root ? (
          <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
        ) : null}

        <Button type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending ? "در حال ذخیره..." : "ذخیره پروفایل"}
        </Button>
      </form>
    </Form>
  );
}

function toFormValues(profile: InternProfile): InternProfileFormValues {
  return {
    first_name: profile.first_name,
    last_name: profile.last_name,
    headline: profile.headline,
    about: profile.about,
    field_of_study: profile.field_of_study,
    university: profile.university,
    education_level: profile.education_level,
    city: profile.city,
    country: profile.country,
    github_url: profile.github_url,
    linkedin_url: profile.linkedin_url,
    website_url: profile.website_url,
    collaboration_type: profile.collaboration_type || "any",
    availability: profile.availability,
    expected_salary_min:
      profile.expected_salary_min != null ? String(profile.expected_salary_min) : "",
    expected_salary_max:
      profile.expected_salary_max != null ? String(profile.expected_salary_max) : "",
    skills_text: formatCsvList(profile.skills),
    soft_skills_text: formatCsvList(profile.soft_skills),
    languages_text: formatLanguagesText(profile.languages),
  };
}
