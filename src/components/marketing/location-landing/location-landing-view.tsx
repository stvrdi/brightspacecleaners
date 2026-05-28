import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { HeroBookingPanel } from "@/components/marketing/hero-booking-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import type {
  LocationHeroTextLink,
  LocationLandingData,
} from "@/lib/content/location-landing-data";
import { formatMoney } from "@/lib/format/money";
import { ArrowRight, Check, ChevronRight, Home, Star } from "lucide-react";
import Link from "next/link";

type Props = {
  data: LocationLandingData;
  quoteHref: string;
  bookHref: string;
  minPriceCents: number;
};

/** Build quote URL with UTM-style context on the server. */
function quoteHrefForLocation(quotePath: string, city: string, slug: string) {
  const sep = quotePath.includes("?") ? "&" : "?";
  return `${quotePath}${sep}from=local&city=${encodeURIComponent(city)}&page=${encodeURIComponent(slug)}`;
}

function hrefForLocationHeroLink(
  link: LocationHeroTextLink,
  q: string,
  bookBase: string,
) {
  switch (link.kind) {
    case "packages":
      return "/packages";
    case "quote":
      return q;
    case "book":
      return bookBase;
    case "home":
      return "/";
  }
}

function formatFaqAnswer(answer: string, minPriceCents: number) {
  return answer.replace(/\{\{MIN_PRICE\}\}/g, formatMoney(minPriceCents));
}

const DEFAULT_HERO_TEXT_LINKS: LocationHeroTextLink[] = [
  { label: "View cleaning packages", kind: "packages" },
  { label: "Get a custom quote", kind: "quote" },
  { label: "Book your cleaning", kind: "book" },
];

export function LocationLandingView({
  data,
  quoteHref,
  bookHref,
  minPriceCents,
}: Props) {
  const q = quoteHrefForLocation(quoteHref, data.city, data.slug);
  const bookBase = bookHref || "/book-now";
  const heroUtilityLinks = data.heroTextLinks ?? DEFAULT_HERO_TEXT_LINKS;

  return (
    <article>
      <nav
        className="border-b border-[var(--bsc-border)]/80 bg-white/90 py-3 text-[13px] text-[var(--bsc-slate)]"
        aria-label="Breadcrumb"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-1.5 px-4 sm:px-6 lg:px-8">
          <Link
            className="font-medium text-[var(--bsc-navy-soft)] transition-colors hover:text-[var(--bsc-navy-ink)]"
            href="/"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
          <span className="line-clamp-1 text-[var(--bsc-slate-muted)]">
            House cleaning in {data.city}
          </span>
        </div>
      </nav>

      <section
        className="relative overflow-hidden border-b border-[var(--bsc-border-strong)]"
        aria-labelledby="location-hero-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-white via-[#fbfcfe] to-[var(--bsc-surface)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-[min(50vh,420px)] w-[min(50vw,520px)] translate-x-[15%] -translate-y-[25%] rounded-full bg-[var(--bsc-navy-soft)]/[0.04] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_min(100%,400px)] lg:items-start lg:gap-10">
            <div className="min-w-0 max-w-2xl space-y-4 lg:max-w-[42rem]">
              <Badge>Greater Cleveland · {data.city}</Badge>
              <h1
                id="location-hero-heading"
                className="font-heading text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[2.1rem] md:text-[2.35rem]"
              >
                House Cleaning Services in {data.city}, Ohio
              </h1>
              <p className="max-w-[min(100%,40rem)] text-pretty text-[15px] leading-[1.62] text-[var(--bsc-slate)] sm:text-[16px]">
                {data.heroSubtext}
              </p>
              {data.heroReinforcement ? (
                <p className="max-w-[min(100%,40rem)] text-pretty text-[15px] leading-[1.62] text-[var(--bsc-slate)] sm:text-[16px]">
                  {data.heroReinforcement}
                </p>
              ) : null}
              <p className="text-[12px] font-medium text-[var(--bsc-slate-muted)] sm:text-[13px]">
                {data.heroTrustLine ?? "Licensed &amp; insured · 5.0-rated local service"}
              </p>
              <p className="text-[12px] font-medium text-[var(--bsc-slate-muted)] sm:text-[13px]">
                {heroUtilityLinks.map((link, i) => (
                  <span key={link.label}>
                    {i > 0 ? " · " : null}
                    <Link
                      className="font-semibold text-[var(--bsc-navy-soft)] underline decoration-[var(--bsc-gold-line)]/50 underline-offset-2 hover:text-[var(--bsc-navy-ink)]"
                      href={hrefForLocationHeroLink(link, q, bookBase)}
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
              <div className="flex flex-col gap-3 sm:max-w-md sm:flex-row sm:items-stretch sm:gap-3">
                <TrackedButtonLink
                  href={q}
                  size="lg"
                  variant="primary"
                  className="w-full min-h-[3rem] gap-2 sm:w-auto"
                  trackId={`location_hero_quote_${data.slug}`}
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-95" strokeWidth={2.25} aria-hidden />
                </TrackedButtonLink>
                <TrackedButtonLink
                  href={bookBase}
                  size="lg"
                  variant="secondary"
                  className="w-full min-h-[3rem] sm:w-auto sm:min-w-[8rem]"
                  trackId={`location_hero_book_${data.slug}`}
                >
                  Schedule Cleaning
                </TrackedButtonLink>
              </div>
              {data.ctaSupportLine ? (
                <p className="text-[12px] text-[var(--bsc-slate-muted)] sm:text-[13px]">
                  {data.ctaSupportLine}
                </p>
              ) : null}
            </div>
            <div className="w-full max-w-[400px] justify-self-center lg:justify-self-end">
              <HeroBookingPanel
                minPriceCents={minPriceCents}
                quoteHref={q}
                bookHref={bookBase}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl">
            Cleaning built around life in {data.city}
          </h2>
          <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
            {data.localIntro}
          </p>
          {data.localIntroExtra?.map((p, i) => (
            <p
              key={i}
              className="mt-4 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base"
            >
              {p}
            </p>
          ))}
          {data.localIntroClosing ? (
            <p className="mt-4 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
              {data.localIntroClosing}
            </p>
          ) : null}
        </div>
      </section>

      {data.localSeoBlock ? (
        <section
          className="bsc-section-y border-b border-[var(--bsc-border)] bg-white"
          aria-labelledby="location-seo-block"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2
              id="location-seo-block"
              className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl"
            >
              {data.localSeoBlock.h2}
            </h2>
            <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
              {data.localSeoBlock.body}
            </p>
          </div>
        </section>
      ) : null}

      <section
        className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]"
        aria-labelledby="location-services"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
            <span className="text-[var(--bsc-gold-bright)]">·</span> What we offer
          </p>
          <h2
            id="location-services"
            className="font-heading mt-2 text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
          >
            {data.servicesH2Override ?? `Home cleaning services in ${data.city}`}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--bsc-slate)]">
            {data.servicesIntro
              ? data.servicesIntro
              : `From routine maid service to deep cleaning and move days—book what matches your ${data.city} home and schedule.`}
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {data.services.map((s) => (
              <li key={s.title}>
                <Card className="h-full border-[var(--bsc-border)]/95 bg-white/95 p-5 sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/9 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/12">
                    <Home className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                  </div>
                  <CardTitle className="mt-3 text-base sm:text-lg">{s.title}</CardTitle>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--bsc-slate)] sm:text-[14px]">
                    {s.description}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-white" aria-labelledby="location-why">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="location-why"
            className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
          >
            Why homeowners in {data.city} choose us
          </h2>
          {data.whyUsIntro ? (
            <p className="mt-2 max-w-3xl text-pretty text-[15px] leading-[1.65] text-[var(--bsc-slate)] sm:text-base">
              {data.whyUsIntro}
            </p>
          ) : null}
          <ul
            className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5${data.whyUsIntro ? " mt-6" : " mt-8"}`}
            role="list"
          >
            {data.whyUs.map((w) => (
              <li
                key={w.title}
                className="flex gap-3 rounded-2xl border border-[var(--bsc-border)]/90 bg-white p-4 shadow-[var(--shadow-sm)]"
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-gold-muted)]/90 text-[var(--bsc-gold-bright)]"
                  aria-hidden
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-[var(--bsc-navy-ink)] sm:text-[15px]">
                    {w.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--bsc-slate)]">{w.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]" aria-labelledby="location-process">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="location-process"
            className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
          >
            How it works
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-[var(--bsc-slate)]">{data.processIntro}</p>
          <ol className="mt-8 space-y-4 md:grid md:grid-cols-3 md:gap-5 md:space-y-0">
            {data.processSteps.map((step, i) => (
              <li key={step.title}>
                <div className="flex h-full flex-col rounded-2xl border border-[var(--bsc-border)]/95 bg-white/95 p-5 shadow-[var(--shadow-card)]">
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--bsc-slate-muted)]">
                    Step {i + 1}
                  </span>
                  <h3 className="font-heading mt-2 text-base font-semibold text-[var(--bsc-navy-ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--bsc-slate)]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-white" aria-labelledby="location-area">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="location-area" className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl">
            Service area
          </h2>
          <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
            {data.serviceArea}
          </p>
          {data.serviceAreaTrustLine ? (
            <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
              {data.serviceAreaTrustLine}
            </p>
          ) : null}
          {data.serviceAreaNote ? (
            <p className="mt-3 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
              {data.serviceAreaNote}
            </p>
          ) : null}
        </div>
      </section>

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]" aria-labelledby="location-review">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2
            id="location-review"
            className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl"
          >
            A note from a neighbor
          </h2>
          <Card className="mt-4 border-[var(--bsc-border)]/95 p-5 sm:mt-5 sm:p-6">
            <p className="text-[15px] font-medium leading-[1.65] text-[var(--bsc-navy-ink)] sm:text-[1.02rem]">
              &ldquo;{data.testimonial.quote}&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold text-[var(--bsc-navy-ink)]">
              {data.testimonial.attribution}
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--bsc-slate-muted)]">
              {data.testimonial.place}
            </p>
          </Card>
        </div>
      </section>

      {data.faq && data.faq.length > 0 ? (
        <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-white" aria-labelledby="location-faq">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2
              id="location-faq"
              className="font-heading text-pretty text-lg font-semibold text-[var(--bsc-navy-ink)] sm:text-xl"
            >
              {data.faqTitle ?? "Frequently asked questions"}
            </h2>
            <ul className="mt-5 space-y-5" role="list">
              {data.faq.map((item) => (
                <li key={item.q}>
                  <h3 className="text-[15px] font-semibold text-[var(--bsc-navy-ink)]">{item.q}</h3>
                  <p className="mt-2 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
                    {formatFaqAnswer(item.a, minPriceCents)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bsc-section-y border-b border-[var(--bsc-border)] bg-gradient-to-b from-slate-100/40 via-white to-white">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-1 flex items-center justify-center gap-0.5 text-amber-500/90" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber-400/90" strokeWidth={0.4} />
            ))}
          </div>
          <h2 className="font-heading text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl">
            {data.closingCta}
          </h2>
          <p className="mt-2 text-sm text-[var(--bsc-slate)]">
            {data.closingSubtext
              ? data.closingSubtext
              : `House cleaning, maid service, and deep help—serving ${data.city} and Greater Cleveland.`}
          </p>
          <div className="mx-auto mt-6 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink href={q} size="lg" variant="primary" className="w-full sm:w-auto" trackId={`location_close_quote_${data.slug}`}>
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
              trackId={`location_close_book_${data.slug}`}
            >
              Request Cleaning
            </TrackedButtonLink>
          </div>
          {data.closingCtaSupportLine ? (
            <p className="mt-3 text-[12px] text-[var(--bsc-slate-muted)] sm:text-[13px]">
              {data.closingCtaSupportLine}
            </p>
          ) : null}
          <p className="mt-5 text-sm text-[var(--bsc-slate)]">
            {heroUtilityLinks.map((link, i) => (
              <span key={link.label}>
                {i > 0 ? " · " : null}
                <Link
                  className="font-semibold text-[var(--bsc-cta-primary)] hover:underline"
                  href={hrefForLocationHeroLink(link, q, bookBase)}
                >
                  {link.label}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
    </article>
  );
}
