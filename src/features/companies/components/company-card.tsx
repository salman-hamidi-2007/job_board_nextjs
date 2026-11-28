import Link from "next/link";
import { Building2Icon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";
import type { PublicCompanySummary } from "@/features/companies/types/company.types";
import { opportunityTypeLabels } from "@/features/opportunities/utils/labels";
import type { OpportunityType } from "@/types/api";

interface CompanyCardProps {
  company: PublicCompanySummary;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Card className="h-full ring-border/60 hover:ring-primary/30">
      <CardHeader className="gap-3">
        <div className="flex size-10 items-center justify-center rounded-[10px] bg-theme-light text-primary">
          <Building2Icon className="size-5" />
        </div>
        <CardTitle className="text-xl">
          <Link href={publicRoutes.companyDetail(company.slug)} className="hover:text-primary">
            {company.name}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <p>{company.opportunityCount.toLocaleString("fa-IR")} فرصت فعال</p>
        {company.locations.length > 0 ? <p>{company.locations.join("، ")}</p> : null}
        <div className="flex flex-wrap gap-1.5">
          {company.opportunityTypes.map((type) => (
            <Badge key={type} variant="secondary">
              {opportunityTypeLabels[type as OpportunityType] ?? type}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
