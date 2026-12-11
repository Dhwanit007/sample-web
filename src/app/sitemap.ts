import type { MetadataRoute } from "next";
import { AGENCY_CONFIG } from "@/data/agency";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = AGENCY_CONFIG.siteUrl.replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-10T00:00:00.000Z",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
