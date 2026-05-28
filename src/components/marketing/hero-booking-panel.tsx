import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { formatMoney } from "@/lib/format/money";
import { ArrowRight, Calendar, ListChecks, ShieldCheck, Sparkles, Users } from "lucide-react";

export function HeroBookingPanel({
  minPriceCents,
  quoteHref,
  bookHref,
}: {
  minPriceCents: number;
  quoteHref: string;
  bookHref: string;
}) {
  const steps = [
    {
      icon: ListChecks,
      label: "Share your priorities",
      sub: "Tell us your home and goals—we use it for your quote and visit.",
    },
    {
      icon: Calendar,
      label: "Pick a time that fits",
      sub: "See real openings and lock a window that works for you.",
    },
    {
      icon: Sparkles,
      label: "Pay securely online",
      sub: "Checkout and confirmations in one trusted flow.",
    },
  ];

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[var(--bsc-navy-soft)]/[0.06] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-4 -left-2 h-24 w-24 rounded-full bg-[var(--bsc-gold-muted)] blur-2xl"
        aria-hidden
      />

      <div className="relative">
        <div className="absolute -inset-px rounded-[1.125rem] bg-gradient-to-br from-white via-slate-50/95 to-slate-200/30" />
        <div
          className="relative overflow-hidden rounded-[1.0625rem] border border-[var(--bsc-border-strong)] bg-white/[0.94] p-4 shadow-[var(--shadow-panel)] backdrop-blur-xl sm:p-5"
          style={{
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.98) inset, 0 1px 2px rgba(5,13,24,0.04), 0 28px 56px -20px rgba(5,13,24,0.12)",
          }}
        >
          <div className="border-b border-slate-200/70 pb-2.5 sm:pb-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0 flex-1 pr-0 sm:pr-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
                  Online booking
                </p>
                <p className="font-heading mt-1 text-base font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--bsc-navy-ink)] sm:mt-1.5 sm:text-lg sm:leading-tight md:text-xl">
                  Quote here, schedule instantly
                </p>
                <p className="mt-1.5 text-[10px] font-medium leading-snug text-[var(--bsc-slate-muted)] sm:text-[11px]">
                  Request and schedule service online
                </p>
                <ul
                  className="mt-2 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:mt-2.5 sm:gap-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  role="list"
                  aria-label="Service assurances"
                >
                  <li className="shrink-0">
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-slate-50/90 px-1.5 py-0.5 pl-1.5 pr-2 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[var(--bsc-navy-soft)] ring-1 ring-black/[0.03] sm:gap-1.5 sm:px-2 sm:py-0.5 sm:text-[9px] sm:tracking-[0.1em]">
                      <ShieldCheck
                        className="h-2.5 w-2.5 shrink-0 text-[var(--bsc-gold-bright)]/85 sm:h-3 sm:w-3"
                        strokeWidth={1.85}
                        aria-hidden
                      />
                      Fully insured
                    </span>
                  </li>
                  <li className="shrink-0">
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-slate-50/90 px-1.5 py-0.5 pl-1.5 pr-2 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[var(--bsc-navy-soft)] ring-1 ring-black/[0.03] sm:gap-1.5 sm:px-2 sm:py-0.5 sm:text-[9px] sm:tracking-[0.1em]">
                      <Users
                        className="h-2.5 w-2.5 shrink-0 text-[var(--bsc-gold-bright)]/85 sm:h-3 sm:w-3"
                        strokeWidth={1.85}
                        aria-hidden
                      />
                      Vetted team
                    </span>
                  </li>
                </ul>
              </div>
              <div className="shrink-0 self-start rounded-lg border border-[var(--bsc-navy-soft)]/15 bg-gradient-to-b from-[var(--bsc-navy-soft)]/[0.08] to-[var(--bsc-navy-mid)]/[0.06] px-3 py-1.5 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:py-2 sm:pt-1.5">
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[var(--bsc-slate)]">
                  Est. from
                </p>
                <p className="font-heading mt-0.5 text-lg font-bold tabular-nums tracking-tight text-[var(--bsc-navy-ink)] sm:text-xl">
                  {formatMoney(minPriceCents)}
                </p>
              </div>
            </div>
          </div>

          <ul className="divide-y divide-slate-200/60">
            {steps.map((s, i) => (
              <li
                key={s.label}
                className="flex items-start gap-1.5 py-2 first:pt-2 last:pb-0 sm:gap-2 sm:py-2.5 sm:first:pt-2.5 md:first:pt-3"
              >
                <span
                  className="mt-0.5 flex h-[1.4rem] min-w-[1.4rem] shrink-0 items-center justify-center rounded border border-[var(--bsc-gold-line)]/40 bg-gradient-to-b from-white to-[var(--bsc-surface-warm)] px-0.5 font-mono text-[9.5px] font-bold tabular-nums leading-none text-[var(--bsc-gold)] shadow-[var(--shadow-sm)]"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bsc-surface)] text-[var(--bsc-navy-soft)] ring-1 ring-[var(--bsc-border)]/90 shadow-[0_1px_2px_rgba(5,13,24,0.04)] sm:h-8 sm:w-8">
                  <s.icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={1.7} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold leading-snug text-[var(--bsc-navy-ink)] sm:text-[12.5px] md:text-[13px]">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-medium leading-[1.45] text-[var(--bsc-slate)] sm:text-[11px] sm:leading-[1.45] md:text-[11.5px] md:leading-relaxed">
                    {s.sub}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-0 rounded-md border border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white px-2.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:mt-0.5">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-[var(--bsc-slate-muted)] sm:text-[8.5px] sm:tracking-[0.18em]">
              Typical visits from
            </p>
            <p className="font-heading mt-0.5 text-[1.125rem] font-bold leading-tight tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:mt-1 sm:text-xl md:text-2xl">
              {formatMoney(minPriceCents)}
              <span className="ml-1.5 text-[11px] font-medium text-[var(--bsc-slate-muted)] sm:text-xs">
                entry pricing
              </span>
            </p>
          </div>

          <div className="mt-2.5 flex flex-col gap-2.5 sm:mt-3 sm:flex-row sm:items-stretch sm:gap-2.5">
            <TrackedButtonLink
              href={quoteHref}
              size="md"
              variant="primary"
              className="w-full min-h-[3rem] gap-2 sm:w-auto sm:min-w-[8.5rem]"
              trackId="hero_panel_get_quote"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden />
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookHref}
              variant="secondary"
              size="md"
              className="w-full min-h-[3rem] sm:w-auto sm:min-w-[7.5rem]"
              trackId="hero_panel_book_now"
            >
              Schedule Cleaning
            </TrackedButtonLink>
          </div>

          <p className="mt-3 text-center text-[9.5px] font-medium leading-relaxed text-[var(--bsc-slate-muted)] sm:text-[10px]">
            Secure online booking · Bright Space Cleaners
          </p>
        </div>
      </div>
    </div>
  );
}
