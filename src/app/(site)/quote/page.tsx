import { JobberBookingEmbed } from "@/components/marketing/jobber-booking-embed";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Badge } from "@/components/ui/badge";
import { getCtaSiteConfig, getPackages } from "@/lib/data/site-data";
import { Check, ChevronDown } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a cleaning quote for your Greater Cleveland home. Submit a few details and Bright Space Cleaners will follow up with options—then book when you are ready.",
};

const TRUST_POINTS = [
  "No obligation—just tell us what you need",
  "Residential, deep clean, move, and recurring options",
  "We follow up with a clear quote before you schedule",
] as const;

const AFTER_SUBMIT_STEPS = [
  "We review your request in Jobber",
  "We send a tailored quote for your home",
  "You approve the quote when it looks right",
  "We schedule your cleaning and confirm the details",
] as const;

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const sp = await searchParams;
  const [packages, cta] = await Promise.all([getPackages(), getCtaSiteConfig()]);
  const selectedPackage = packages.find((p) => p.slug === sp.package);
  const bookHref = cta.bookNowPath || "/book-now";

  return (
    <div className="bg-[var(--bsc-surface-warm)]">
      <section className="relative overflow-hidden border-b border-[var(--bsc-border-strong)]">
        <div
          className="absolute inset-0 bg-gradient-to-b from-white via-[#fbfcfe] to-[var(--bsc-surface)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-[min(55vh,420px)] w-[min(50vw,520px)] translate-x-[18%] -translate-y-[28%] rounded-full bg-[var(--bsc-navy-soft)]/[0.045] blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <Badge className="mx-auto">Custom quote · Bright Space Cleaners</Badge>

          <h1 className="font-heading mt-5 text-balance text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.032em] text-[var(--bsc-navy-ink)] sm:text-[2.35rem] sm:leading-[1.08] md:text-[2.5rem]">
            Get a Cleaning Quote
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-[1.62] text-[var(--bsc-slate)] sm:text-[16px] sm:leading-[1.58]">
            Share your service details below. We&apos;ll review your request and follow up
            with a quote—no booking required until you&apos;re ready.
          </p>

          <ul
            className="mx-auto mt-8 max-w-xl space-y-3 text-left sm:mt-10"
            role="list"
            aria-label="Why request a quote"
          >
            {TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-lg border border-[var(--bsc-border)]/90 bg-white/80 px-4 py-3 shadow-[var(--shadow-sm)]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-gold-muted)] text-[var(--bsc-gold-bright)]">
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-[15px] font-medium leading-snug text-[var(--bsc-navy-soft)]">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10">
            <TrackedButtonLink
              href="#quote-form"
              size="lg"
              variant="primary"
              className="w-full min-h-[3rem] sm:w-auto sm:min-w-[12rem]"
              trackId="quote_hero_cta"
            >
              Start Quote Request
              <ChevronDown className="h-4 w-4 shrink-0 opacity-90" strokeWidth={2.25} aria-hidden />
            </TrackedButtonLink>
            <p className="text-[13px] text-[var(--bsc-slate)]">
              Ready to schedule instead?{" "}
              <a
                href={bookHref}
                className="font-semibold text-[var(--bsc-navy-soft)] underline decoration-[var(--bsc-navy-soft)]/30 underline-offset-2"
              >
                Book online
              </a>
            </p>
          </div>
        </div>
      </section>

      <section
        id="quote-form"
        className="bsc-section-y scroll-mt-20 border-b border-[var(--bsc-border)] bg-white"
        aria-labelledby="quote-form-heading"
      >
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="quote-form-heading"
              className="font-heading text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
            >
              Request your quote
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
              Use the form below to tell us about your home and the cleaning you need.
              Your request goes straight to our Jobber inbox so we can quote quickly.
            </p>
            {selectedPackage ? (
              <p className="mx-auto mt-4 max-w-xl rounded-lg border border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)] px-4 py-3 text-[14px] leading-relaxed text-[var(--bsc-navy-soft)]">
                You selected <span className="font-semibold">{selectedPackage.name}</span>
                —mention that in the form notes so we can quote the right package.
              </p>
            ) : null}
          </div>

          <div className="mx-auto mt-8 max-w-[900px] overflow-hidden rounded-2xl border border-[var(--bsc-border)] bg-white p-4 shadow-[var(--shadow-card)] sm:mt-10 sm:p-6 md:p-8">
            <JobberBookingEmbed />
          </div>
        </div>
      </section>

      <section
        className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]"
        aria-labelledby="after-quote-heading"
      >
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2
            id="after-quote-heading"
            className="font-heading text-center text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
          >
            What happens after you submit?
          </h2>
          <ol className="mt-8 space-y-4" role="list">
            {AFTER_SUBMIT_STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-xl border border-[var(--bsc-border)]/90 bg-white px-4 py-4 shadow-[var(--shadow-sm)] sm:px-5"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)] text-sm font-bold text-white"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <p className="pt-1 text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
