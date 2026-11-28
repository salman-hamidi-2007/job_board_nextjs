import type { MetadataRoute } from "next";

import { appConfig } from "@/config/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard/", "/auth/", "/design-system", "/forbidden"],
      },
    ],
    sitemap: `${appConfig.appUrl}/sitemap.xml`,
  };
}
