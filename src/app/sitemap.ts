import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { works } from "@/data/works";
import { audiences } from "@/data/audiences";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["/", "/about/", "/works/", "/project/", "/news/", "/judgeq/", "/booking/", "/booking/resources/"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...audiences.map((a) => ({
      url: `${site.url}/booking/${a.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...works.map((w) => ({
      url: `${site.url}/works/${w.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
