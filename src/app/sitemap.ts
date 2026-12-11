import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${siteUrl}${p.href === "/" ? "" : p.href}`,
    changeFrequency: p.href === "/gallery" ? "monthly" : "yearly",
    priority: p.href === "/" ? 1 : 0.7,
  }));
}
