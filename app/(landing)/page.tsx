// app/(landing)/page.tsx
import HeroSection from "@/components/landing/HeroSection/index";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { FeaturesSection } from "@/components/landing/features";
import { LocationSection } from "@/components/landing/LocationSection";
import { AiAgentSection } from "@/components/landing/AiAgentSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ShowcaseSection } from "@/components/landing/Showcase";
import { CapabilitiesSection } from "@/components/landing/Capabilities";
import { ComparisonSection } from "@/components/landing/Comparison";
import { QrDemoSection } from "@/components/landing/QrDemo";
import { PricingSection } from "@/components/landing/pricing";
import { FaqSection } from "@/components/landing/FAQ";
import { FinalCtaSection } from "@/components/landing/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchPublicPlans } from "@/lib/api/subscription/publicPlans";
import { fetchPublicStats } from "@/lib/api/publicStats";
import { homeStructuredData } from "@/lib/seo/jsonld";
import { ogImage, site } from "@/lib/seo/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
    images: [ogImage.landing],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: ogImage.landing.url, alt: ogImage.landing.alt }],
  },
};

const LandingPage = async () => {
  const [plans, stats] = await Promise.all([fetchPublicPlans(), fetchPublicStats()]);

  return (
    <main>
      <JsonLd data={homeStructuredData(plans)} />
      <HeroSection />
      <StatsStrip stats={stats} />
      <FeaturesSection />
      <LocationSection />
      <AiAgentSection />
      <HowItWorks />
      <ShowcaseSection />
      <CapabilitiesSection />
      <ComparisonSection />
      <QrDemoSection />
      <PricingSection initialPlans={plans} />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
};

export default LandingPage;
