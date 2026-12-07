import type { Metadata } from "next";
import { absoluteUrl, ogImage, site } from "./site";

/** Transactional pages: crawlable enough for noindex to be seen, not indexable. */
export function privatePageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: site.locale,
      siteName: site.name,
      images: [ogImage.brand],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage.brand.url, alt: ogImage.brand.alt }],
    },
  };
}
