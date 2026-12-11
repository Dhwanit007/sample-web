import type { MetadataRoute } from "next";
import { AGENCY_CONFIG } from "@/data/agency";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = AGENCY_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
