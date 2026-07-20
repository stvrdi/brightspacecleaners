import type { Metadata } from "next";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { getCtaSiteConfig, getPackages } from "@/lib/data/site-data";
import { formatMoney } from "@/lib/format/money";
import { stringArrayFromJson } from "@/lib/utils/json";
import type { PackageRow } from "@/types/domain";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description:
    "Residential cleaning packages for Greater Cleveland homes—Basic, Deep, Move In/Out, Recurring, and Custom cleans with starting prices.",
};

function packageFeatureLines(pkg: PackageRow): string[] {
  if (pkg.featureLabels?.length) return pkg.featureLabels;
  return stringArrayFromJson(pkg.inclusions);
}

export default async function PackagesPage() {
  const [packages, cta] = await Promise.all([getPackages(), getCtaSiteConfig()]);
  const bookBase = cta.bookNowPath || "/book-now";
  const orderedPackages = [...packages].sort((a, b) => {
    if (a.slug === "recurring-cleaning") return -1;
    if (b.slug === "recurring-cleaning") return 1;
    return a.sort_order - b.sort_order;
  });

  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-gradient-to-b from-[var(--bsc-blue-soft)] to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Packages & pricing"
            title="Choose a starting point—we fine-tune scope before your visit"
            description="Serving Greater Cleveland with clear starting prices. When you are ready, book online or request a quote and we will follow up personally."
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:space-y-10 lg:px-8 lg:py-16">
        {orderedPackages.map((pkg) => {
          const lines = packageFeatureLines(pkg);
          const bookHref = `${bookBase}?package=${encodeURIComponent(pkg.slug)}`;
          return (
            <Card
              key={pkg.id}
              className="grid gap-8 border-slate-200/90 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <div>
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <p className="mt-3 text-slate-600">{pkg.short_description}</p>
                {pkg.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pkg.description}
                  </p>
                ) : null}
                <div className="mt-6 flex flex-wrap items-baseline gap-3">
                  <p className="text-4xl font-semibold text-slate-900">
                    {formatMoney(pkg.base_price_cents)}
                  </p>
                  <span className="text-sm font-medium text-slate-500">starting price</span>
                </div>
                {pkg.estimated_hours ? (
                  <p className="mt-2 text-sm text-slate-600">
                    Estimated time:{" "}
                    <span className="font-semibold text-slate-900">
                      {pkg.estimated_hours} hours
                    </span>{" "}
                    (varies by home)
                  </p>
                ) : null}
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`${cta.getQuotePath}?package=${pkg.slug}`}>
                    Get a custom quote
                  </ButtonLink>
                  <TrackedButtonLink
                    href={bookHref}
                    variant="secondary"
                    trackId="packages_book_package"
                    packageSlug={pkg.slug}
                  >
                    Schedule Cleaning
                  </TrackedButtonLink>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--bsc-blue)]">
                  Included services
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {lines.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--bsc-gold)]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                {pkg.ideal_use_case ? (
                  <div className="mt-6 rounded-xl bg-white p-4 text-sm text-slate-600 shadow-sm">
                    <p className="font-semibold text-slate-900">Ideal for</p>
                    <p className="mt-1">{pkg.ideal_use_case}</p>
                  </div>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
