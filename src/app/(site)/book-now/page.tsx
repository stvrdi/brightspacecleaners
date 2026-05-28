import { JobberBookingEmbed } from "@/components/marketing/jobber-booking-embed";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronDown } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Cleaning Services | Bright Space Cleaners",
  description:
    "Book residential, deep cleaning, move-in/move-out, recurring, and commercial cleaning services online with Bright Space Cleaners.",
};

const TRUST_POINTS = [
  "Residential and commercial cleaning",
  "One-time, deep, and recurring service options",
  "Local, reliable, and easy to schedule",
] as const;

const AFTER_SUBMIT_STEPS = [
  "We review your service request",
  "We confirm the date, time, and details",
  "You receive your cleaning appointment confirmation",
  "Our team arrives ready to clean",
] as const;

const FAQ_ITEMS = [
  {
    q: "Can I book recurring cleaning?",
    a: "Yes. You can request weekly, bi-weekly, monthly, or custom recurring cleaning.",
  },
  {
    q: "Do I need to be home during the cleaning?",
    a: "Not always. Many clients provide access instructions after booking.",
  },
  {
    q: "Can I request a deep clean?",
    a: "Yes. Select the service that best fits your needs or include details in the request form.",
  },
  {
    q: "Do you handle commercial cleaning?",
    a: "Yes. Commercial clients can submit a request and we'll follow up with the right next steps.",
  },
] as const;

export default function BookNowPage() {
  return (
    <div className="bg-[var(--bsc-surface-warm)]">
      {/* Hero */}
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
          <Badge className="mx-auto">Online booking · Bright Space Cleaners</Badge>

          <h1 className="font-heading mt-5 text-balance text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.032em] text-[var(--bsc-navy-ink)] sm:text-[2.35rem] sm:leading-[1.08] md:text-[2.5rem]">
            Book Your Cleaning Online
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-[1.62] text-[var(--bsc-slate)] sm:text-[16px] sm:leading-[1.58]">
            Choose the service you need, submit your details, and Bright Space Cleaners will
            confirm your appointment.
          </p>

          <ul
            className="mx-auto mt-8 max-w-xl space-y-3 text-left sm:mt-10"
            role="list"
            aria-label="Why book with Bright Space Cleaners"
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

          <div className="mt-8 sm:mt-10">
            <TrackedButtonLink
              href="#booking-form"
              size="lg"
              variant="primary"
              className="w-full min-h-[3rem] sm:w-auto sm:min-w-[12rem]"
              trackId="book_now_hero_cta"
            >
              Start Booking Below
              <ChevronDown className="h-4 w-4 shrink-0 opacity-90" strokeWidth={2.25} aria-hidden />
            </TrackedButtonLink>
          </div>
        </div>
      </section>

      {/* Jobber embed */}
      <section
        id="booking-form"
        className="bsc-section-y scroll-mt-20 border-b border-[var(--bsc-border)] bg-white"
        aria-labelledby="booking-form-heading"
      >
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="booking-form-heading"
              className="font-heading text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
            >
              Ready to schedule?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
              Use the form below to request your cleaning appointment. Once submitted, we&apos;ll
              review the details and confirm your booking.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-[900px] overflow-hidden rounded-2xl border border-[var(--bsc-border)] bg-white p-4 shadow-[var(--shadow-card)] sm:mt-10 sm:p-6 md:p-8">
            <JobberBookingEmbed />
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section
        className="bsc-section-y border-b border-[var(--bsc-border)] bg-[var(--bsc-surface-warm)]"
        aria-labelledby="after-submit-heading"
      >
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2
            id="after-submit-heading"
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

      {/* FAQ */}
      <section
        className="bsc-section-y bg-white"
        aria-labelledby="book-now-faq-heading"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2
            id="book-now-faq-heading"
            className="font-heading text-center text-xl font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-2xl"
          >
            Frequently asked questions
          </h2>
          <ul className="mt-8 space-y-6 sm:mt-10 sm:space-y-8" role="list">
            {FAQ_ITEMS.map((item) => (
              <li
                key={item.q}
                className="rounded-xl border border-[var(--bsc-border)]/80 bg-[var(--bsc-surface-warm)]/50 px-4 py-5 sm:px-6"
              >
                <h3 className="text-[15px] font-semibold text-[var(--bsc-navy-ink)] sm:text-base">
                  {item.q}
                </h3>
                <p className="mt-2 text-pretty text-[15px] leading-[1.7] text-[var(--bsc-slate)] sm:text-base">
                  {item.a}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
