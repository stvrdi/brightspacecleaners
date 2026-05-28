import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Card, CardTitle } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { formatMoney } from "@/lib/format/money";
import { stringArrayFromJson } from "@/lib/utils/json";
import type { PackageRow } from "@/types/domain";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Lock,
  Shield,
  Star,
  ThumbsUp,
} from "lucide-react";

const TRUST_STRIP = [
  { label: "Licensed & insured", icon: Shield },
  { label: "Satisfaction guaranteed", icon: ThumbsUp },
  { label: "Flexible scheduling", icon: Calendar },
  { label: "Secure booking", icon: Lock },
] as const;

function getValueBullets(pkg: PackageRow): [string, string] {
  if (pkg.featureLabels && pkg.featureLabels.length >= 2) {
    return [pkg.featureLabels[0]!, pkg.featureLabels[1]!];
  }
  if (pkg.featureLabels?.length === 1) {
    return [pkg.featureLabels[0]!, "Clear scope before we arrive"];
  }
  const inc = stringArrayFromJson(pkg.inclusions);
  if (inc.length >= 2) return [inc[0]!, inc[1]!];
  if (inc.length === 1) return [inc[0]!, "Upfront, honest time estimates"];
  return ["Room-by-room attention", "Supplies and equipment included"];
}

function popularSlugFor(packages: PackageRow[]): string | null {
  if (packages.some((p) => p.slug === "deep-clean")) return "deep-clean";
  if (packages.some((p) => p.slug === "basic-clean")) return "basic-clean";
  return null;
}

export function PackagePreview({
  packages,
  quoteHref,
  bookHref,
}: {
  packages: PackageRow[];
  quoteHref: string;
  bookHref: string;
}) {
  const top = packages.slice(0, 3);
  const bookBase = bookHref || "/book-now";
  const popular = popularSlugFor(top);

  return (
    <section
      id="pricing"
      className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
              <span className="text-[var(--bsc-gold-bright)]">·</span> Popular packages
            </p>
            <h2 className="font-heading mt-3 text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[1.9rem] md:text-[2rem] md:leading-tight">
              Cleveland home cleaning: simple, transparent pricing
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--bsc-slate)]">
              Know the starting point before you book. Whether you are comparing
              house cleaning in North Olmsted or a deep clean near Strongsville, adjust
              scope in your quote, then pick a time that fits in minutes.
            </p>
          </div>
          <ButtonLink href="/packages" variant="secondary" size="md" className="shrink-0">
            Compare all packages
          </ButtonLink>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-[var(--bsc-border)]/80 py-4 sm:gap-x-7 sm:py-4"
          role="list"
        >
          {TRUST_STRIP.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-[12px] font-semibold text-[var(--bsc-navy-soft)]"
              role="listitem"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-border)] shadow-[0_1px_2px_rgba(5,13,24,0.04)]">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden />
              </span>
              {label}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6 lg:gap-7">
          {top.map((pkg) => {
            const isPopular = popular !== null && pkg.slug === popular;
            const [a, b] = getValueBullets(pkg);
            return (
              <Card
                key={pkg.id}
                className="group relative flex flex-col border-[var(--bsc-border)]/95 bg-white/95 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover),var(--shadow-md)]"
              >
                {isPopular ? (
                  <p className="mb-1 text-center">
                    <span className="inline-block rounded-full border border-amber-300/50 bg-gradient-to-b from-amber-50 to-amber-100/60 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-950/90 ring-1 ring-amber-200/30 shadow-[0_1px_0_rgba(255,255,255,0.85)_inset]">
                      Most popular
                    </span>
                  </p>
                ) : null}
                <div className={isPopular ? "" : "pt-0.5"}>
                  <CardTitle className="text-[1.05rem]">{pkg.name}</CardTitle>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--bsc-slate)]">
                    {pkg.short_description}
                  </p>
                </div>

                <div className="mt-5 border-b border-dashed border-[var(--bsc-border)]/90 pb-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
                    From
                  </p>
                  <p className="font-heading mt-0.5 text-[2.125rem] font-bold leading-none tracking-[-0.04em] text-[var(--bsc-navy-ink)] sm:text-[2.25rem]">
                    {formatMoney(pkg.base_price_cents)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--bsc-slate-muted)]">
                    starting at · homes vary by size
                  </p>
                  {pkg.estimated_hours ? (
                    <p className="mt-1.5 text-xs text-[var(--bsc-slate)]">
                      Est. {pkg.estimated_hours} hours on site
                    </p>
                  ) : null}
                </div>

                <ul className="mt-6 space-y-2.5 text-[12.5px] leading-snug text-[var(--bsc-navy-soft)]">
                  <li className="flex gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bsc-gold-bright)]"
                      strokeWidth={1.8}
                      aria-hidden
                    />
                    <span>{a}</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bsc-gold-bright)]"
                      strokeWidth={1.8}
                      aria-hidden
                    />
                    <span>{b}</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-col gap-1.5 border-t border-[var(--bsc-border)]/90 pt-5">
                  <TrackedButtonLink
                    href={`${quoteHref}?package=${pkg.slug}`}
                    size="sm"
                    className="w-full"
                    trackId="package_preview_quote"
                    packageSlug={pkg.slug}
                    variant="primary"
                  >
                    Get a Quote
                  </TrackedButtonLink>
                  <div className="space-y-1">
                    <TrackedButtonLink
                      href={`${bookBase}?package=${pkg.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full gap-1.5"
                      trackId="package_preview_book"
                      packageSlug={pkg.slug}
                    >
                      <span>Schedule Cleaning</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-80" strokeWidth={2.2} aria-hidden />
                    </TrackedButtonLink>
                    <p className="pt-0.5 text-center text-[11px] font-medium text-[var(--bsc-slate-muted)]">
                      See live availability in seconds
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[var(--bsc-border)]/80 bg-gradient-to-b from-slate-100/45 to-white px-5 py-8 text-center shadow-[var(--shadow-sm)] sm:px-8 sm:py-8">
          <h3 className="font-heading text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl">
            Not sure which package fits?
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--bsc-slate)] sm:text-[15px]">
            Get a personalized quote in minutes—tell us a bit about your home and we will
            point you in the right direction.
          </p>
          <div className="mx-auto mt-6 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5 sm:px-4">
            <TrackedButtonLink
              href={quoteHref}
              size="md"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[10rem]"
              trackId="package_section_footer_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="md"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[10rem]"
              trackId="package_section_footer_book"
            >
              Request Cleaning
            </TrackedButtonLink>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[var(--bsc-border)]/90 bg-gradient-to-b from-white to-slate-50/80 px-5 py-6 shadow-[var(--shadow-card)] sm:px-8 sm:py-7">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--bsc-slate-muted)]">
              Our commitment
            </p>
            <h3 className="font-heading mt-2.5 text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl">
              Trained, vetted professionals
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--bsc-slate)]">
              Consistent, respectful crews and clear communication—so the home you
              return to matches the service you expect.
            </p>
            <div className="mt-4 flex items-center justify-center gap-0.5 text-amber-500/95">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400/95 text-amber-500"
                  strokeWidth={0.5}
                  aria-hidden
                />
              ))}
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[var(--bsc-navy-soft)]">5.0</p>
            <p className="mt-1 text-xs text-[var(--bsc-slate-muted)]">
              Loved by homeowners across the Greater Cleveland area
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
