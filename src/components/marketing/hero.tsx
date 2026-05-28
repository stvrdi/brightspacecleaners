import { HeroBookingPanel } from "@/components/marketing/hero-booking-panel";
import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CalendarClock, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

const trustUnderCtas: { label: string; Icon: typeof CalendarClock }[] = [
  { label: "Online booking", Icon: CalendarClock },
  { label: "Licensed & insured", Icon: ShieldCheck },
  { label: "West Side coverage", Icon: MapPin },
];

export function Hero({
  minPriceCents,
  quoteHref,
  bookHref,
}: {
  minPriceCents: number;
  quoteHref: string;
  bookHref: string;
}) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--bsc-border-strong)]"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-white via-[#fbfcfe] to-[var(--bsc-surface)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-12%,rgba(30,60,100,0.04),transparent_55%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(5,13,24,0.009)_1px,transparent_1px),linear-gradient(90deg,rgba(5,13,24,0.009)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-[min(65vh,480px)] w-[min(50vw,560px)] translate-x-[18%] -translate-y-[28%] rounded-full bg-[var(--bsc-navy-soft)]/[0.045] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-52 w-80 -translate-x-1/2 translate-y-1/3 rounded-full bg-[#c8d4e6]/[0.35] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-[5.25rem] lg:pt-[4.5rem]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_min(100%,408px)] lg:gap-12 xl:gap-16">
          <div className="w-full min-w-0 max-w-2xl space-y-5 lg:max-w-[40rem]">
            <Badge>Locally owned · Greater Cleveland</Badge>

            <h1 className="font-heading text-balance text-[1.875rem] font-semibold leading-[1.12] tracking-[-0.032em] text-[var(--bsc-navy-ink)] sm:max-w-[32rem] sm:text-[2.4rem] sm:leading-[1.08] md:text-[2.5rem] md:leading-[1.06] lg:max-w-none lg:text-[2.625rem]">
              Reliable home cleaning for Greater Cleveland homes
            </h1>

            <p className="max-w-[min(100%,36rem)] text-pretty text-[15px] font-normal leading-[1.62] text-[var(--bsc-slate)] sm:text-[16px] sm:leading-[1.58]">
              Professional house cleaning in Cleveland and the West Side—home cleaning
              services for one-time, recurring, and deep visits, plus optional maid
              service in Cleveland on a schedule that fits. Local routes across Northeast
              Ohio connect suburbs like Westlake, Avon, and Bay Village. Consistent,
              thorough work, upfront pricing, and licensed, insured teams. Get a custom
              quote, or book online with live availability—
              <Link
                className="font-semibold text-[var(--bsc-navy-soft)] underline decoration-[var(--bsc-gold-line)]/60 underline-offset-2 transition-colors hover:text-[var(--bsc-navy-ink)]"
                href="/#service-areas"
              >
                see service areas
              </Link>
              .
            </p>

            <div className="flex flex-col gap-3 sm:mt-0 sm:max-w-xl sm:flex-row sm:items-stretch sm:gap-3">
              <TrackedButtonLink
                href={quoteHref}
                size="lg"
                variant="primary"
                trackId="hero_get_quote"
                className="w-full min-h-[3rem] gap-2 sm:w-auto sm:shrink-0"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 shrink-0 opacity-95" strokeWidth={2.25} aria-hidden />
              </TrackedButtonLink>
              <TrackedButtonLink
                href={bookHref}
                size="lg"
                variant="secondary"
                trackId="hero_book_now"
                className="w-full min-h-[3rem] sm:w-auto sm:min-w-[8.5rem]"
              >
                Book Online
              </TrackedButtonLink>
            </div>
            <p className="text-center text-[12px] font-medium leading-snug text-[var(--bsc-slate-muted)] sm:text-left">
              Takes less than 2 minutes · No obligation
            </p>

            <div className="mt-0.5 hidden flex-wrap items-center gap-x-0.5 gap-y-1.5 rounded-lg border border-[var(--bsc-border)]/90 bg-white/75 px-2.5 py-1.5 shadow-[0_1px_3px_rgba(5,13,24,0.04),var(--shadow-sm)] backdrop-blur-md sm:gap-x-0 sm:px-3 sm:py-1.5 lg:flex">
              {trustUnderCtas.map(({ label, Icon }, i) => (
                <Fragment key={label}>
                  {i > 0 ? (
                    <span
                      className="mx-0.5 hidden h-2.5 w-px shrink-0 bg-[var(--bsc-border-strong)]/80 sm:inline-block"
                      aria-hidden
                    />
                  ) : null}
                  <span className="flex min-h-[44px] min-w-0 items-center gap-1.5 text-[10.5px] font-semibold leading-tight tracking-wide text-[var(--bsc-navy-soft)] sm:gap-1.5 sm:text-[11px]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-surface)] text-[var(--bsc-gold-bright)] shadow-[0_0_0_1px_rgba(5,13,24,0.04)]">
                      <Icon className="h-3 w-3" strokeWidth={1.9} aria-hidden />
                    </span>
                    <span className="break-words sm:whitespace-nowrap">{label}</span>
                  </span>
                </Fragment>
              ))}
            </div>

            <Link
              href="/packages"
              className="hidden min-h-11 items-center text-[13px] font-bold leading-snug text-[var(--bsc-navy-soft)] underline decoration-[var(--bsc-gold-line)] decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-[var(--bsc-navy-ink)] lg:inline-flex"
            >
              View packages &amp; starting prices
            </Link>
          </div>

          <div className="w-full max-w-[400px] justify-self-center min-[480px]:max-w-[420px] lg:max-w-[min(100%,430px)] lg:justify-self-end lg:self-start lg:row-span-1 lg:-translate-y-5">
            <HeroBookingPanel
              minPriceCents={minPriceCents}
              quoteHref={quoteHref}
              bookHref={bookHref}
            />
          </div>

          <div className="space-y-4 lg:col-span-2 lg:hidden">
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--bsc-border)]/90 bg-white/75 px-2.5 py-2 shadow-[0_1px_3px_rgba(5,13,24,0.04),var(--shadow-sm)] backdrop-blur-md">
              {trustUnderCtas.map(({ label, Icon }) => (
                <span
                  key={label}
                  className="flex min-h-11 min-w-0 max-w-full items-center gap-1.5 rounded-md py-0.5 text-[10.5px] font-semibold leading-snug tracking-wide text-[var(--bsc-navy-soft)]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-surface)] text-[var(--bsc-gold-bright)] shadow-[0_0_0_1px_rgba(5,13,24,0.04)]">
                    <Icon className="h-3 w-3" strokeWidth={1.9} aria-hidden />
                  </span>
                  <span className="min-w-0 break-words">{label}</span>
                </span>
              ))}
            </div>
            <Link
              href="/packages"
              className="inline-flex min-h-11 items-center text-[13px] font-bold text-[var(--bsc-navy-soft)] underline decoration-[var(--bsc-gold-line)] decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-[var(--bsc-navy-ink)]"
            >
              View packages &amp; starting prices
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
