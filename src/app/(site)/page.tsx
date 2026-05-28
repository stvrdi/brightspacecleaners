import { Hero } from "@/components/marketing/hero";
import { HeroTrustFeatures } from "@/components/marketing/hero-trust-features";
import { CustomQuoteCta } from "@/components/marketing/custom-quote-cta";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PackagePreview } from "@/components/marketing/package-preview";
import { ServiceAreasSection } from "@/components/marketing/service-areas-section";
import { WhyChooseUs } from "@/components/marketing/why-choose-us";
import { Testimonials } from "@/components/marketing/testimonials";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-json-ld";
import {
  getBusinessSettings,
  getCtaSiteConfig,
  getHeroUiSettings,
  getPackages,
  getServiceAreaNames,
} from "@/lib/data/site-data";
import type { Metadata } from "next";

const HOME_TITLE = "House Cleaning, Greater Cleveland | Bright Space Cleaners";
const HOME_DESC =
  "Reliable home cleaning in Greater Cleveland, including Westlake, Avon, Bay Village, and North Olmsted. Get a quote or book online in minutes.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESC,
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESC,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESC,
  },
};

export default async function HomePage() {
  const [packages, cities, heroUi, cta, business] = await Promise.all([
    getPackages(),
    getServiceAreaNames("home"),
    getHeroUiSettings(),
    getCtaSiteConfig(),
    getBusinessSettings(),
  ]);
  const minStart = packages.length
    ? Math.min(...packages.map((p) => p.base_price_cents))
    : 11900;

  return (
    <>
      <LocalBusinessJsonLd business={business} />
      <Hero
        minPriceCents={minStart}
        quoteHref={cta.getQuotePath}
        bookHref={cta.bookNowPath}
      />
      {heroUi.trustStripEnabled ? (
        <HeroTrustFeatures quoteHref={cta.getQuotePath} bookHref={cta.bookNowPath} />
      ) : null}
      <PackagePreview
        packages={packages}
        quoteHref={cta.getQuotePath}
        bookHref={cta.bookNowPath}
      />
      <HowItWorks quoteHref={cta.getQuotePath} bookHref={cta.bookNowPath} />

      <CustomQuoteCta quoteHref={cta.getQuotePath} bookHref={cta.bookNowPath} />

      <WhyChooseUs quoteHref={cta.getQuotePath} bookHref={cta.bookNowPath} />

      <ServiceAreasSection
        cities={cities}
        quoteHref={cta.getQuotePath}
        bookHref={cta.bookNowPath}
      />

      <Testimonials quoteHref={cta.getQuotePath} bookHref={cta.bookNowPath} />
    </>
  );
}
