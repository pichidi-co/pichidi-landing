/**
 * Canonical site identity.
 * Production origin is pichidi.ir. A localhost or non-https NEXT_PUBLIC_SITE_URL
 * must never become a canonical, Open Graph, or sitemap URL.
 */

const PRODUCTION_ORIGIN = "https://pichidi.ir";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return PRODUCTION_ORIGIN;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local");
    if (url.protocol === "https:" && !isLocal) return url.origin;
  } catch {
    /* ignore malformed env and keep the production origin */
  }
  return PRODUCTION_ORIGIN;
}

export const site = {
  name: "پیچیدی",
  alternateName: "Pichidi",
  url: resolveSiteUrl(),
  title: "پیچیدی | نرم‌افزار حضور و غیاب آنلاین",
  description:
    "پیچیدی نرم‌افزار حضور و غیاب آنلاین برای کارفرماست. ثبت ورود و خروج با لوکیشن یا وای‌فای، همراه با دستیار هوش مصنوعی که داده‌ها رو تحلیل می‌کنه و کارهای دستی رو انجام می‌ده. اشتراک‌ها یک‌ماهه‌ان.",
  locale: "fa_IR",
  language: "fa",
  /** Shown in the site footer. Not invented. */
  phoneDisplay: "09136900677",
  phoneE164: "+989136900677",
  logoPath: "/images/charactor/pichidi-avatar-3.png",
} as const;

export const ogImage = {
  brand: {
    url: "/og/pichidi-brand.png",
    width: 1200,
    height: 630,
    alt: "پیچیدی؛ نرم‌افزار حضور و غیاب آنلاین",
    type: "image/png",
  },
  landing: {
    url: "/og/pichidi-landing.png",
    width: 1200,
    height: 630,
    alt: "پیچیدی؛ ثبت ورود و خروج با موبایل، بدون دستگاه",
    type: "image/png",
  },
  pricing: {
    url: "/og/pichidi-pricing.png",
    width: 1200,
    height: 630,
    alt: "تعرفه‌های ماهانه پیچیدی",
    type: "image/png",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${site.url}/`;
  return `${site.url}${normalized}`;
}
