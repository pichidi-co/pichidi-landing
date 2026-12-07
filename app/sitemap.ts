import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/site";

/**
 * The public site is one indexable document. Section hashes are not separate URLs.
 * Checkout and payment routes are noindex and stay out of the sitemap.
 * lastmod is omitted: there is no content timestamp to report accurately.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
