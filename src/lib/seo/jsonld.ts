import { faqData } from "@/components/constant/faq";
import type { PricingPlan } from "@/lib/api/subscription/types";
import { absoluteUrl, ogImage, site } from "./site";

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const softwareId = `${site.url}/#software`;
const webpageId = `${site.url}/#webpage`;

const FEATURES = [
  "ثبت ورود و خروج با اپلیکیشن موبایل، بدون دستگاه حضور و غیاب",
  "ثبت حضور مبتنی بر لوکیشن و محدوده مجاز",
  "ثبت حضور مبتنی بر وای‌فای مجموعه",
  "شیفت ثابت، چرخشی و شناور؛ سقف تعداد را پلن اشتراک مشخص می‌کند",
  "گزارش حضور و تحلیل تأخیر، تعجیل و غیبت",
  "دستیار هوش مصنوعی برای تحلیل داده‌ها و انجام کارهای دستی",
];

function offerNodes(plans: PricingPlan[]) {
  return plans
    .filter((plan) => plan.isActive && !plan.deletedAt && !plan.durationMinutes)
    .map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
      price: String(plan.price),
      priceCurrency: plan.currency || "IRT",
      availability: "https://schema.org/InStock",
      url: `${site.url}/#pricing`,
      eligibleDuration: {
        "@type": "QuantitativeValue",
        value: plan.durationDays > 0 ? plan.durationDays : 30,
        unitCode: "DAY",
      },
    }));
}

export function homeStructuredData(plans: PricingPlan[] | null) {
  const offers = plans ? offerNodes(plans) : [];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        alternateName: site.alternateName,
        url: site.url,
        description: site.description,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(site.logoPath),
        },
        telephone: site.phoneE164,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneE164,
          contactType: "customer support",
          availableLanguage: ["fa"],
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: site.name,
        alternateName: site.alternateName,
        url: site.url,
        inLanguage: site.language,
        description: site.description,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: site.name,
        alternateName: site.alternateName,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Employee attendance and time tracking",
        operatingSystem: "Web, Android, iOS",
        url: site.url,
        description: site.description,
        featureList: FEATURES,
        publisher: { "@id": organizationId },
        ...(offers.length > 0 ? { offers } : {}),
      },
      {
        "@type": ["WebPage", "FAQPage"],
        "@id": webpageId,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": softwareId },
        publisher: { "@id": organizationId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl(ogImage.landing.url),
        },
        mainEntity: faqData.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
