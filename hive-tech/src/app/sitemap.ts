import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const routes = [
    { path: "", priority: 1, frequency: "weekly" as const },
    { path: "/services", priority: 0.9, frequency: "monthly" as const },
    { path: "/pricing", priority: 0.9, frequency: "monthly" as const },
    { path: "/about", priority: 0.7, frequency: "monthly" as const },
    { path: "/contact", priority: 0.8, frequency: "monthly" as const },
    { path: "/faq", priority: 0.7, frequency: "monthly" as const },
    { path: "/resources", priority: 0.5, frequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, frequency: "yearly" as const },
  ];

  return routes.map(({ path, priority, frequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: frequency,
    priority,
  }));
}
