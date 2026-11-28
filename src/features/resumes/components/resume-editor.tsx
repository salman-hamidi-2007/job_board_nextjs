"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { dashboardRoutes } from "@/constants/routes";
import {
  useAddCertificateMutation,
  useAddEducationMutation,
  useAddExperienceMutation,
  useAddProjectMutation,
  useResumeQuery,
  useUpdateResumeMutation,
} from "@/features/resumes/hooks/use-resumes";
import {
  certificateSchema,
  educationSchema,
  experienceSchema,
  projectSchema,
  resumeMetaSchema,
  type CertificateFormValues,
  type EducationFormValues,
  type ExperienceFormValues,
  type ProjectFormValues,
  type ResumeMetaFormValues,
} from "@/features/resumes/schemas/resume.schema";
import { getErrorMessage } from "@/lib/api/errors";
import { formatCsvList, optionalDate, parseCsvList } from "@/lib/utils/csv-list";

interface ResumeEditorProps {
  resumeId: number;
}

export function ResumeEditor({ resumeId }: ResumeEditorProps) {
  const resumeQuery = useResumeQuery(resumeId);
  const updateMutation = useUpdateResumeMutation(resumeId);
  const addEducation = useAddEducationMutation(resumeId);
  const addExperience = useAddExperienceMutation(resumeId);
  const addProject = useAddProjectMutation(resumeId);
  const addCertificate = useAddCertificateMutation(resumeId);

  const metaForm = useForm<ResumeMetaFormValues>({
    resolver: zodResolver(resumeMetaSchema),
    defaultValues: { title: "", summary: "", skills_text: "", is_default: false },
  });
  const educationForm = useForm<EducationFormValues>({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      school: "",
      degree: "",
      field_of_study: "",
      start_date: "",
      end_date: "",
      description: "",
    },
  });
  const experienceForm = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    defaultValues: {
      company: "",
      title: "",
      start_date: "",
      end_date: "",
      is_current: false,
      description: "",
    },
  });
  const projectForm = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: "", url: "", description: "", technologies_text: "" },
  });
  const certificateForm = useForm<CertificateFormValues>({
    resolver: zodResolver(certificateSchema),
    defaultValues: { name: "", issuer: "", issue_date: "", credential_url: "" },
  });

  useEffect(() => {
    if (!resumeQuery.data) {
      return;
    }
    metaForm.reset({
      title: resumeQuery.data.title,
      summary: resumeQuery.data.summary,
      skills_text: formatCsvList(resumeQuery.data.skills),
      is_default: resumeQuery.data.is_default,
    });
  }, [metaForm, resumeQuery.data]);

  if (resumeQuery.isLoading) {
    return <LoadingState />;
  }

  if (resumeQuery.isError || !resumeQuery.data) {
    return <ErrorState description={getErrorMessage(resumeQuery.error)} />;
  }

  const resume = resumeQuery.data;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href={dashboardRoutes.intern.resumes}>بازگشت به لیست رزومه‌ها</Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>اطلاعات اصلی</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...metaForm}>
            <form
              className="space-y-4"
              onSubmit={metaForm.handleSubmit(async (values) => {
                await updateMutation.mutateAsync({
                  title: values.title,
                  summary: values.summary ?? "",
                  skills: parseCsvList(values.skills_text),
                  is_default: values.is_default,
                });
              })}
            >
              <FormField
                control={metaForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عنوان</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={metaForm.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>خلاصه</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={metaForm.control}
                name="skills_text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مهارت‌ها</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={metaForm.control}
                name="is_default"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>رزومه پیش‌فرض</FormLabel>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={updateMutation.isPending}>
                ذخیره تغییرات
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <SectionCard
        title="تحصیلات"
        items={resume.educations.map((item) => `${item.school} — ${item.degree || "—"}`)}
      >
        <Form {...educationForm}>
          <form
            className="grid gap-3 sm:grid-cols-2"
            onSubmit={educationForm.handleSubmit(async (values) => {
              await addEducation.mutateAsync({
                school: values.school,
                degree: values.degree ?? "",
                field_of_study: values.field_of_study ?? "",
                start_date: optionalDate(values.start_date),
                end_date: optionalDate(values.end_date),
                description: values.description ?? "",
              });
              educationForm.reset();
            })}
          >
            <FormField
              control={educationForm.control}
              name="school"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>مدرسه/دانشگاه</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={educationForm.control}
              name="degree"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>مدرک</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={educationForm.control}
              name="field_of_study"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رشته</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="sm:col-span-2" disabled={addEducation.isPending}>
              افزودن تحصیل
            </Button>
          </form>
        </Form>
      </SectionCard>

      <SectionCard
        title="سوابق شغلی"
        items={resume.experiences.map((item) => `${item.title} @ ${item.company}`)}
      >
        <Form {...experienceForm}>
          <form
            className="grid gap-3 sm:grid-cols-2"
            onSubmit={experienceForm.handleSubmit(async (values) => {
              await addExperience.mutateAsync({
                company: values.company,
                title: values.title,
                start_date: optionalDate(values.start_date),
                end_date: optionalDate(values.end_date),
                is_current: values.is_current,
                description: values.description ?? "",
              });
              experienceForm.reset({
                ...experienceForm.getValues(),
                company: "",
                title: "",
                description: "",
                is_current: false,
              });
            })}
          >
            <FormField
              control={experienceForm.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>شرکت</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={experienceForm.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عنوان</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={experienceForm.control}
              name="is_current"
              render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0 sm:col-span-2">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>مشغول به کار</FormLabel>
                </FormItem>
              )}
            />
            <Button type="submit" className="sm:col-span-2" disabled={addExperience.isPending}>
              افزودن سابقه
            </Button>
          </form>
        </Form>
      </SectionCard>

      <SectionCard title="پروژه‌ها" items={resume.projects.map((item) => item.name)}>
        <Form {...projectForm}>
          <form
            className="grid gap-3"
            onSubmit={projectForm.handleSubmit(async (values) => {
              await addProject.mutateAsync({
                name: values.name,
                url: values.url ?? "",
                description: values.description ?? "",
                technologies: parseCsvList(values.technologies_text),
              });
              projectForm.reset();
            })}
          >
            <FormField
              control={projectForm.control}
              name="name"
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
              control={projectForm.control}
              name="technologies_text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تکنولوژی‌ها</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={addProject.isPending}>
              افزودن پروژه
            </Button>
          </form>
        </Form>
      </SectionCard>

      <SectionCard
        title="گواهی‌ها"
        items={resume.certificates.map((item) => `${item.name} — ${item.issuer || "—"}`)}
      >
        <Form {...certificateForm}>
          <form
            className="grid gap-3 sm:grid-cols-2"
            onSubmit={certificateForm.handleSubmit(async (values) => {
              await addCertificate.mutateAsync({
                name: values.name,
                issuer: values.issuer ?? "",
                issue_date: optionalDate(values.issue_date),
                credential_url: values.credential_url ?? "",
              });
              certificateForm.reset();
            })}
          >
            <FormField
              control={certificateForm.control}
              name="name"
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
              control={certificateForm.control}
              name="issuer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>صادرکننده</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="sm:col-span-2" disabled={addCertificate.isPending}>
              افزودن گواهی
            </Button>
          </form>
        </Form>
      </SectionCard>
    </div>
  );
}

function SectionCard({
  title,
  items,
  children,
}: {
  title: string;
  items: string[];
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length > 0 ? (
          <ul className="list-disc space-y-1 pe-5 text-sm text-muted-foreground">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">موردی ثبت نشده است.</p>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
