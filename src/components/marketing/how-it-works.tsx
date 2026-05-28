"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import {
  CalendarCheck,
  CalendarClock,
  FileText,
  Home,
  Lock,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 480;
const STAGGER_MS = 90;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const steps = [
  {
    title: "Tell us about your home",
    body: "Share rooms, layout, and priorities in a short quote or when you select a package.",
    icon: Home,
    poweredBy: null as string | null,
  },
  {
    title: "Book your date instantly",
    body: "Pick a live time slot and check out in one quick flow when you are ready—no phone tag.",
    icon: CalendarCheck,
    poweredBy: "Online booking",
  },
  {
    title: "Enjoy a professionally cleaned home",
    body: "We arrive on schedule so the finish matches what you asked for—every time.",
    icon: Sparkles,
    poweredBy: null as string | null,
  },
] as const;

const TRUST_ROW = [
  { label: "No contracts", icon: FileText },
  { label: "Easy rescheduling", icon: CalendarClock },
  { label: "Secure checkout", icon: Lock },
] as const;

type Props = {
  quoteHref: string;
  bookHref: string;
};

export function HowItWorks({ quoteHref, bookHref }: Props) {
  const bookBase = bookHref || "/book-now";
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    if (mq.matches) setInView(true);
    const onChange = () => {
      setReduceMotion(mq.matches);
      if (mq.matches) setInView(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  const show = reduceMotion || inView;
  const headDelay = reduceMotion ? 0 : 40;
  const stepDelay = (i: number) => (reduceMotion ? 0 : 80 + i * STAGGER_MS);
  const trustDelay = reduceMotion ? 0 : 80 + steps.length * STAGGER_MS + 100;
  const ctaDelay = reduceMotion ? 0 : 80 + steps.length * STAGGER_MS + 200;

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bsc-section-y border-b border-[var(--bsc-border)] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "max-w-2xl transition-[opacity,transform]",
            !show && !reduceMotion && "translate-y-3 opacity-0",
            show && "translate-y-0 opacity-100",
          )}
          style={{
            transitionDuration: reduceMotion ? "0ms" : `${DURATION_MS}ms`,
            transitionTimingFunction: EASE,
            transitionDelay: reduceMotion ? "0ms" : `${headDelay}ms`,
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
            <span className="text-[var(--bsc-gold)]">·</span> How it works
          </p>
          <h2 className="font-heading mt-3 text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--bsc-navy)] sm:text-[1.9rem] md:text-[2rem] md:leading-tight">
            From quote to clean in 3 simple steps
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-[16px]">
            Book Greater Cleveland home cleaning
            online: tell us about your home, pick a time, and meet the plan—whether you
            need a single visit or an ongoing home cleaning on the West Side.
          </p>
        </div>

        <ol className="relative mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-7 lg:gap-8">
          {steps.map((step, i) => {
            const StepIcon = step.icon;
            return (
              <li
                key={step.title}
                className={cn(
                  "relative transition-[transform,box-shadow,opacity] duration-500 will-change-transform",
                  "max-md:not-last:relative max-md:not-last:pb-6 max-md:not-last:after:absolute max-md:not-last:after:bottom-0 max-md:not-last:after:left-6 max-md:not-last:after:right-6 max-md:not-last:after:h-px max-md:not-last:after:bg-gradient-to-r max-md:not-last:after:from-[var(--bsc-gold-line)]/25 max-md:not-last:after:from-10% max-md:not-last:after:via-[var(--bsc-border)]/60 max-md:not-last:after:to-[var(--bsc-gold-line)]/25 max-md:not-last:after:to-90%",
                  show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{
                  transitionDelay: reduceMotion ? "0ms" : `${stepDelay(i)}ms`,
                  transitionDuration: reduceMotion ? "0ms" : "500ms",
                  transitionTimingFunction: EASE,
                }}
              >
                {i < steps.length - 1 ? (
                  <div
                    className="pointer-events-none absolute right-0 top-[3.25rem] z-0 hidden h-px w-[calc(1.75rem+1px)] translate-x-full bg-gradient-to-r from-[var(--bsc-gold-line)]/35 to-[var(--bsc-gold-line)]/5 md:block"
                    aria-hidden
                  />
                ) : null}
                <Card className="group relative h-full border-[var(--bsc-border)]/95 bg-[var(--bsc-surface-warm)]/50 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
                  <div
                    className={cn(
                      "relative z-[1] flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/9 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/14 transition-transform duration-500",
                      show ? "scale-100" : "scale-[0.97]",
                    )}
                    style={{
                      transitionDelay: reduceMotion ? "0ms" : `${stepDelay(i) + 40}ms`,
                      transitionDuration: reduceMotion ? "0ms" : "500ms",
                      transitionTimingFunction: EASE,
                    }}
                  >
                    <StepIcon className="h-6 w-6" strokeWidth={1.7} aria-hidden />
                  </div>
                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--bsc-gold)]">
                    Step {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-heading mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--bsc-navy)]">
                    {step.title}
                  </h3>
                  {step.poweredBy ? (
                    <p className="mt-1.5 text-[11px] font-medium text-[var(--bsc-slate-muted)]/90">
                      {step.poweredBy}
                    </p>
                  ) : null}
                  <p className="mt-3 text-[13px] leading-relaxed text-[var(--bsc-slate)]/88">
                    {step.body}
                  </p>
                </Card>
              </li>
            );
          })}
        </ol>

        <div
          className={cn(
            "mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-t border-[var(--bsc-border)]/70 pt-7 text-[12px] font-semibold text-[var(--bsc-navy-soft)]",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${trustDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
          role="list"
        >
          {TRUST_ROW.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-1.5" role="listitem">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/6 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/10">
                <Icon className="h-3 w-3" strokeWidth={2} aria-hidden />
              </span>
              {label}
            </div>
          ))}
        </div>

        <div
          className={cn(
            "mx-auto mt-10 max-w-2xl text-center sm:mt-11",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${ctaDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
        >
          <p className="font-heading text-lg font-semibold tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-xl">
            Ready to get started?
          </p>
          <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink
              href={quoteHref}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[8.5rem]"
              trackId="how_it_works_get_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[7.5rem]"
              trackId="how_it_works_book_now"
            >
              Book Online
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
