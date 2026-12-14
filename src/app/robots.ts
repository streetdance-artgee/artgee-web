import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

// 검색엔진과 주요 AI 크롤러를 모두 허용한다.
export default function robots(): MetadataRoute.Robots {
  const bots = ["Googlebot", "Yeti", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"];
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...bots.map((b) => ({ userAgent: b, allow: "/" }))],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
