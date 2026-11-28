import type { MetadataRoute } from "next";

import { appConfig } from "@/config/env";
import { companyService } from "@/features/companies/services/company.service";
import { opportunityService } from "@/features/opportunities/services/opportunity.service";
import { publicRoutes } from "@/constants/routes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    publicRoutes.home,
    publicRoutes.opportunities,
    publicRoutes.companies,
    publicRoutes.about,
    publicRoutes.contact,
    publicRoutes.privacy,
    publicRoutes.terms,
  ].map((path) => ({
    url: `${appConfig.appUrl}${path === "/" ? "" : path}`,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  try {
    const [opportunities, companies] = await Promise.all([
      opportunityService.list(),
      companyService.listPublic(),
    ]);

    const opportunityRoutes = opportunities.map((opportunity) => ({
      url: `${appConfig.appUrl}${publicRoutes.opportunityDetail(opportunity.slug)}`,
      lastModified: opportunity.updated_at,
      changeFrequency: "daily" as const,
      priority: 0.8,
    }));

    const companyRoutes = companies.map((company) => ({
      url: `${appConfig.appUrl}${publicRoutes.companyDetail(company.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    return [...staticRoutes, ...opportunityRoutes, ...companyRoutes];
  } catch {
    return staticRoutes;
  }
}
