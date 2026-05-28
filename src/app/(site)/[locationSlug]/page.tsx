import { LocationLandingView } from "@/components/marketing/location-landing/location-landing-view";
import { LocationLandingJsonLd } from "@/components/seo/location-landing-json-ld";
import {
  getLocationLandingData,
  LOCATION_LANDING_SLUGS,
} from "@/lib/content/location-landing-data";
import { getSiteUrl } from "@/lib/seo/site-url";
import { getCtaSiteConfig, getPackages } from "@/lib/data/site-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ locationSlug: string }>;
};

export function generateStaticParams() {
  return LOCATION_LANDING_SLUGS.map((locationSlug) => ({ locationSlug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locationSlug } = await params;
  const data = getLocationLandingData(locationSlug);
  if (!data) {
    return { title: "Not found" };
  }
  const site = getSiteUrl();
  const url = `${site}/${data.slug}`;
  return {
    title: data.title,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      type: "website",
      url,
    },
  };
}

export default async function LocationSlugPage({ params }: PageProps) {
  const { locationSlug } = await params;
  const data = getLocationLandingData(locationSlug);
  if (!data) {
    notFound();
  }
  const [packages, cta] = await Promise.all([getPackages(), getCtaSiteConfig()]);
  const minStart = packages.length
    ? Math.min(...packages.map((p) => p.base_price_cents))
    : 11900;

  return (
    <>
      <LocationLandingJsonLd data={data} />
      <LocationLandingView
        data={data}
        minPriceCents={minStart}
        quoteHref={cta.getQuotePath}
        bookHref={cta.bookNowPath}
      />
    </>
  );
}
