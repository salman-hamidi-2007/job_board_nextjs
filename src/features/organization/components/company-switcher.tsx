"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCompanyWorkspace } from "@/features/organization/context/company-workspace";
import { companyStatusLabels } from "@/features/companies/utils/labels";

export function CompanySwitcher() {
  const { companies, activeCompany, setActiveCompanyId } = useCompanyWorkspace();

  if (companies.length <= 1 || !activeCompany) {
    return null;
  }

  return (
    <Select
      value={String(activeCompany.id)}
      onValueChange={(value) => setActiveCompanyId(Number(value))}
    >
      <SelectTrigger className="h-8 w-[200px]">
        <SelectValue placeholder="انتخاب شرکت" />
      </SelectTrigger>
      <SelectContent>
        {companies.map((company) => (
          <SelectItem key={company.id} value={String(company.id)}>
            {company.name} · {companyStatusLabels[company.status]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
