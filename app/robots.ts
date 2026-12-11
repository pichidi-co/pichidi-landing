import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/site";

/** Crawlers that fetch pages for search or live answers. */
const SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
];

/**
 * Crawlers used for model training, not live search.
 * Disallow does not affect Googlebot. Google-Extended is the Gemini training opt-out.
 */
const TRAINING_BOTS = [
  "GPTBot",
  "Google-Extended",
  "CCBot",
  "anthropic-ai",
  "ClaudeBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  const publicRule = { allow: "/", disallow: ["/api/", "/demo"] };
  return {
    rules: [
      { userAgent: "*", ...publicRule },
      ...SEARCH_BOTS.map((userAgent) => ({ userAgent, ...publicRule })),
      ...TRAINING_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
