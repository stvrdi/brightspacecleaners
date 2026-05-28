import { getSiteUrl, toTelE164 } from "@/lib/seo/site-url";
import type { BusinessSettings } from "@/types/domain";

type Props = {
  business: BusinessSettings;
  /** Public logo URL, optional */
  logoPath?: string;
};

/**
 * LocalBusiness + CleaningService JSON-LD for the homepage and key landing pages.
 */
export function LocalBusinessJsonLd({ business, logoPath = "/logo.png" }: Props) {
  const site = getSiteUrl();
  const logoUrl = new URL(logoPath, site).toString();
  const cityPlaces = business.serviceAreas
    .filter((n) => !/greater cleveland/i.test(n))
    .map((name) => ({
      "@type": "Place" as const,
      name: name.includes("Ohio") ? name : `${name}, Ohio`,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    name: business.businessName,
    description:
      "House cleaning, home cleaning, and maid service for Greater Cleveland and the West Side. Licensed, insured, 5.0 rated.",
    serviceType: "House cleaning service",
    url: site,
    telephone: toTelE164(business.phone),
    email: business.supportEmail,
    image: [logoUrl],
    areaServed: [
      {
        "@type": "Place",
        name: "Greater Cleveland, Ohio",
        description: "Northeast Ohio, including the West Side of Cleveland and surrounding suburbs",
      },
      ...cityPlaces,
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
