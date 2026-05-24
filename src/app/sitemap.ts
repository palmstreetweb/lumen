import { MetadataRoute } from "next";
import { business } from "@/lib/business";
import { contributors } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: business.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...contributors.map((c) => ({
      url: `${business.url}/contributors/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
