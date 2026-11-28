"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { OpportunitySkill } from "@/features/opportunities/types/opportunity.types";
import {
  employmentTypeLabels,
  experienceLevelLabels,
  opportunityTypeLabels,
  remoteTypeLabels,
} from "@/features/opportunities/utils/labels";
import { publicRoutes } from "@/constants/routes";

interface OpportunityFiltersProps {
  skills: OpportunitySkill[];
}

function updateParam(params: URLSearchParams, key: string, value: string) {
  if (!value || value === "all") {
    params.delete(key);
  } else {
    params.set(key, value);
  }
  params.delete("page");
}

export function OpportunityFilters({ skills }: OpportunityFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function pushParams(mutate: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${publicRoutes.opportunities}?${query}` : publicRoutes.opportunities);
    });
  }

  return (
    <form
      className="grid gap-4 rounded-2xl border border-border bg-card p-4 shadow-card md:grid-cols-2 xl:grid-cols-4"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        pushParams((params) => {
          updateParam(params, "q", String(formData.get("q") ?? ""));
          updateParam(params, "location", String(formData.get("location") ?? ""));
        });
      }}
    >
      <div className="space-y-2 xl:col-span-2">
        <Label htmlFor="q">جستجو</Label>
        <Input
          id="q"
          name="q"
          defaultValue={searchParams.get("q") ?? ""}
          placeholder="عنوان، مهارت یا توضیح"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">موقعیت مکانی</Label>
        <Input
          id="location"
          name="location"
          defaultValue={searchParams.get("location") ?? ""}
          placeholder="مثلاً تهران"
        />
      </div>

      <div className="space-y-2">
        <Label>نوع فرصت</Label>
        <Select
          value={searchParams.get("type") ?? "all"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "type", value ?? "all"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="همه انواع" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه انواع</SelectItem>
            {Object.entries(opportunityTypeLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>مهارت</Label>
        <Select
          value={searchParams.get("skill") ?? "all"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "skill", value ?? "all"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="همه مهارت‌ها" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه مهارت‌ها</SelectItem>
            {skills.map((skill) => (
              <SelectItem key={skill.id} value={skill.slug}>
                {skill.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>سطح تجربه</Label>
        <Select
          value={searchParams.get("experience") ?? "all"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "experience", value ?? "all"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="همه سطوح" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه سطوح</SelectItem>
            {Object.entries(experienceLevelLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>نوع همکاری مکانی</Label>
        <Select
          value={searchParams.get("remote") ?? "all"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "remote", value ?? "all"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="همه" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه</SelectItem>
            {Object.entries(remoteTypeLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>نوع استخدام</Label>
        <Select
          value={searchParams.get("employment") ?? "all"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "employment", value ?? "all"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="همه" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه</SelectItem>
            {Object.entries(employmentTypeLabels).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>مرتب‌سازی</Label>
        <Select
          value={searchParams.get("sort") ?? "newest"}
          onValueChange={(value) =>
            pushParams((params) => updateParam(params, "sort", value ?? "newest"))
          }
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="جدیدترین" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">جدیدترین</SelectItem>
            <SelectItem value="oldest">قدیمی‌ترین</SelectItem>
            <SelectItem value="title">عنوان</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-end gap-2 xl:col-span-4">
        <Button type="submit" disabled={isPending}>
          اعمال جستجو
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => startTransition(() => router.push(publicRoutes.opportunities))}
        >
          پاک کردن فیلترها
        </Button>
      </div>
    </form>
  );
}
