import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/prd`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
