import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(site.lastUpdated),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...site.caseStudies.map(({ slug, updated }) => ({
      url: absoluteUrl(`/work/${slug}`),
      lastModified: new Date(updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
