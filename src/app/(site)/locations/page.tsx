import { LOCATION_LANDING_SLUGS, LOCATION_LANDING_BY_SLUG } from "@/lib/content/location-landing-data";
import { getCtaSiteConfig } from "@/lib/data/site-data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Service areas & locations",
  description:
    "House cleaning and maid service in Westlake, Avon, Bay Village, North Olmsted, Strongsville, and the West Side of Greater Cleveland, Ohio.",
  openGraph: {
    title: "Service areas | Bright Space Cleaners",
    description:
      "Where we offer home cleaning in Greater Cleveland, Northeast Ohio, and the West Side.",
  },
};

export default async function LocationsPage() {
  const cta = await getCtaSiteConfig();
  const quotePath = cta.getQuotePath || "/quote";
  const bookPath = cta.bookNowPath || "/book-now";

  return (
    <div className="bsc-section-y mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
        <span className="text-[var(--bsc-gold)]">·</span> Locations
      </p>
      <h1 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[2rem] sm:leading-tight">
        Greater Cleveland &amp; West Side home cleaning
      </h1>
      <p className="mt-4 text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
        Bright Space Cleaners is a local Northeast Ohio team focused on house cleaning in Cleveland
        suburbs. We run efficient routes on the West Side, so you get predictable windows—not
        all-day &ldquo;maybe&rdquo; blocks. We provide house cleaning services across Greater
        Cleveland, including <strong>Westlake</strong>, <strong>Avon</strong> and Avon Lake,{" "}
        <strong>Bay Village</strong>, <strong>North Olmsted</strong>, and{" "}
        <strong>Strongsville</strong>, with clear coverage and honest service-area fit.
      </p>
      <p className="mt-4 text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
        Planning a <strong>maid service in Cleveland</strong> or a one-time home cleaning in{" "}
        <strong>Bay Village</strong> or <strong>North Olmsted</strong>? Your quote locks scope
        before we arrive, and you can{" "}
        <Link href={bookPath} className="font-semibold text-[var(--bsc-navy-soft)] underline">
          book online
        </Link>{" "}
        to schedule service.
      </p>
      <p className="mt-6 text-[15px] text-[var(--bsc-navy-soft)]">
        <Link
          className="font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-2 transition-colors hover:text-[var(--bsc-cta-primary-hover)]"
          href={quotePath}
        >
          Request a quote
        </Link>{" "}
        to confirm <strong>home cleaning</strong> for your address or{" "}
        <Link
          className="font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-2"
          href="/#service-areas"
        >
          see home service area chips
        </Link>{" "}
        on the homepage.
      </p>

      <div className="mt-12 border-t border-[var(--bsc-border)]/70 pt-10">
        <h2 className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl">
          City cleaning guides
        </h2>
        <p className="mt-2 text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)]">
          Local house cleaning pages with neighborhood-specific context—not copy-paste city swaps.
        </p>
        <ul className="mt-4 space-y-2.5 text-[15px]">
          {LOCATION_LANDING_SLUGS.map((slug) => {
            const row = LOCATION_LANDING_BY_SLUG[slug];
            return (
              <li key={slug}>
                <Link
                  className="font-semibold text-[var(--bsc-cta-primary)] decoration-[var(--bsc-cta-primary)]/25 underline-offset-2 hover:underline"
                  href={`/${slug}`}
                >
                  House cleaning in {row.city}, OH
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
