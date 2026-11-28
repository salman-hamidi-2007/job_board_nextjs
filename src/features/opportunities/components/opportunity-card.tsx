import Link from "next/link";
import { MapPinIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";
import type { Opportunity } from "@/features/opportunities/types/opportunity.types";
import { opportunityTypeLabels, remoteTypeLabels } from "@/features/opportunities/utils/labels";
import { formatDate, formatSalaryRange } from "@/lib/utils/format";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  return (
    <Card className="h-full ring-border/60 hover:ring-primary/30">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{opportunityTypeLabels[opportunity.opportunity_type]}</Badge>
          <Badge variant="secondary">{remoteTypeLabels[opportunity.remote_type]}</Badge>
        </div>
        <CardTitle className="text-xl leading-8">
          <Link
            href={publicRoutes.opportunityDetail(opportunity.slug)}
            className="hover:text-primary"
          >
            {opportunity.title}
          </Link>
        </CardTitle>
        <Link
          href={publicRoutes.companyDetail(opportunity.company_slug)}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          {opportunity.company_name}
        </Link>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <MapPinIcon className="size-4 shrink-0" />
          <span>{opportunity.location || "نامشخص"}</span>
        </p>
        <p>حقوق: {formatSalaryRange(opportunity.salary_min, opportunity.salary_max)}</p>
        {opportunity.skills.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {opportunity.skills.slice(0, 4).map((skill) => (
              <Badge key={skill.id} variant="outline">
                {skill.name}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="justify-between text-xs text-muted-foreground">
        <span>{formatDate(opportunity.published_at ?? opportunity.created_at)}</span>
        <Link
          href={publicRoutes.opportunityDetail(opportunity.slug)}
          className="font-medium text-primary hover:underline"
        >
          جزئیات
        </Link>
      </CardFooter>
    </Card>
  );
}
