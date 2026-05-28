import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import {
  CalendarClock,
  CircleDollarSign,
  MapPin,
  Shield,
  Star,
  UserCheck,
} from "lucide-react";

const CARDS: {
  title: string;
  body: string;
  icon: typeof CircleDollarSign;
}[] = [
  {
    title: "Clear, upfront pricing",
    body: "See starting rates and add-ons in plain terms before you book—no last-minute surprises and no add-on pressure on the day of service.",
    icon: CircleDollarSign,
  },
  {
    title: "Scheduling that works for you",
    body: "Choose times that fit your day. Clear confirmations and on-time visits you can plan around.",
    icon: CalendarClock,
  },
  {
    title: "Local teams, local routes",
    body: "West Side and nearby Cleveland suburbs—sensible routes, honest coverage, no stretched-thin days.",
    icon: MapPin,
  },
  {
    title: "Consistent, vetted cleaners",
    body: "Every visit meets the same bar: vetted, trained team members who treat your home with respect.",
    icon: UserCheck,
  },
];

const TRUST_LINE = [
  { label: "Licensed & insured", icon: Shield, star: false },
  { label: "5.0 customer rating", icon: Star, star: true },
  { label: "Trusted across Greater Cleveland", icon: MapPin, star: false },
] as const;

type Props = {
  quoteHref: string;
  bookHref: string;
};

export function WhyChooseUs({ quoteHref, bookHref }: Props) {
  const bookBase = bookHref || "/book-now";

  return (
    <section
      id="why-choose"
      className="bsc-section-y border-y border-[var(--bsc-border)]/70 bg-gradient-to-b from-white via-[var(--bsc-surface-warm)]/50 to-[var(--bsc-surface)]/95"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why choose us"
          title="Why Cleveland homeowners choose Bright Space Cleaners"
          description="Clear pricing, dependable home cleaning, and a booking experience built around your West Side and Greater Cleveland schedule—from Westlake to Strongsville, Bay Village, and North Olmsted."
        />

        <div className="mt-10 grid gap-5 md:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CARDS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="h-full border-[var(--bsc-border)]/95 bg-white/90 transition-[box-shadow,transform] duration-300 will-change-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover),var(--shadow-sm)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/9 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/14">
                  <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden />
                </div>
                <h3 className="font-heading mt-5 text-lg font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--bsc-slate)]">
                  {item.body}
                </p>
              </Card>
            );
          })}
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 border-t border-[var(--bsc-border)]/60 pt-9 text-center text-[12px] font-semibold text-[var(--bsc-navy-soft)]"
          role="list"
        >
          {TRUST_LINE.map(({ label, icon: Icon, star }) => (
            <div key={label} className="flex items-center justify-center gap-1.5" role="listitem">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/7 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/10">
                {star ? (
                  <Star
                    className="h-3.5 w-3.5 fill-amber-400/90 text-amber-500"
                    strokeWidth={0.4}
                    aria-hidden
                  />
                ) : (
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden />
                )}
              </span>
              {label}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl text-center md:mt-14">
          <p className="font-heading text-lg font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-xl">
            Ready to get started?
          </p>
          <div className="mx-auto mt-5 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink
              href={quoteHref}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[8.5rem]"
              trackId="why_choose_get_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[7.5rem]"
              trackId="why_choose_book_now"
            >
              Request Cleaning
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
