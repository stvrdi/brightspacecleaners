import { getSiteUrl } from "@/lib/seo/site-url";
import type { LocationLandingData } from "@/lib/content/location-landing-data";

type Props = {
  data: LocationLandingData;
};

export function LocationLandingJsonLd({ data }: Props) {
  const site = getSiteUrl();
  const pageUrl = `${site}/${data.slug}`;

  const json = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.title,
    description: data.metaDescription,
    url: pageUrl,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: "Bright Space Cleaners", url: site },
    about: {
      "@type": "Service",
      name: "House cleaning service",
      serviceType: "House cleaning, maid service, deep cleaning, move-in/out",
      areaServed: { "@type": "Place", name: `${data.city}, Ohio` },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site },
        { "@type": "ListItem", position: 2, name: `House cleaning in ${data.city}`, item: pageUrl },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
