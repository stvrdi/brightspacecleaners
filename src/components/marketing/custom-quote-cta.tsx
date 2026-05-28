"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { TrackedTextLink } from "@/components/analytics/tracked-text-link";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils/cn";
import { Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 520;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

type Props = {
  quoteHref: string;
  bookHref: string;
};

export function CustomQuoteCta({ quoteHref, bookHref }: Props) {
  const bookBase = bookHref || "/book-now";
  const blockRef = useRef<HTMLDivElement | null>(null);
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
    const el = blockRef.current;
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  const show = reduceMotion || inView;

  return (
    <section
      id="get-quote"
      className="bsc-section-y border-y border-[var(--bsc-border)]/90 bg-gradient-to-b from-slate-100/50 via-[var(--bsc-surface-warm)] to-[var(--bsc-surface-warm)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={blockRef}
          className={cn(
            "rounded-2xl border border-[var(--bsc-border-strong)]/80 bg-gradient-to-b from-white/95 to-slate-50/90 p-6 shadow-[var(--shadow-card)] backdrop-blur-[2px] sm:p-8 md:p-10",
            "ring-1 ring-white/70",
            "transition-[opacity,transform] duration-500 will-change-transform",
            show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{
            transitionDuration: reduceMotion ? "0ms" : `${DURATION_MS}ms`,
            transitionTimingFunction: EASE,
          }}
        >
          <SectionHeading
            eyebrow="Custom quote"
            title="Get your custom cleaning quote in minutes"
            description="Share a few details and we\u2019ll send a tailored quote. Ready now? Book instantly with live availability."
            className="max-w-2xl"
            titleClassName="text-[1.5rem] leading-[1.2] sm:text-[1.85rem] md:text-[2.125rem] md:leading-[1.18] lg:text-[2.25rem]"
          />

          <div className="mt-6 flex flex-col gap-2 sm:mt-8 md:mt-9">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <TrackedButtonLink
                href={quoteHref}
                size="lg"
                variant="primary"
                className="w-full min-w-0 sm:min-w-[8.5rem]"
                trackId="home_custom_quote_get_quote"
              >
                Get a Quote
              </TrackedButtonLink>
              <TrackedButtonLink
                href={bookBase}
                variant="secondary"
                size="lg"
                className="w-full min-w-0 sm:min-w-[7.5rem]"
                trackId="home_custom_quote_book_now"
              >
                Schedule Cleaning
              </TrackedButtonLink>
            </div>

            <p className="pt-1 text-[12px] font-medium leading-snug text-[var(--bsc-slate)]">
              Takes less than 2 minutes · No obligation
            </p>
            <p className="flex flex-wrap items-center gap-1.5 text-[12px] text-[var(--bsc-slate-muted)]">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--bsc-slate-muted)]/90" strokeWidth={1.5} aria-hidden />
              <span>Secure online booking with Bright Space Cleaners</span>
            </p>
            <p className="pt-0.5 text-[12px] font-medium text-[var(--bsc-navy-soft)]/95">
              Licensed &amp; insured · Trusted across Greater Cleveland
            </p>
            <div className="pt-2">
              <TrackedTextLink
                href="/packages"
                className="text-[13px] font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-[5px] transition-colors hover:text-[var(--bsc-cta-primary-hover)] hover:decoration-[var(--bsc-cta-primary)]/55"
                trackId="home_custom_quote_browse_packages"
              >
                Browse packages
              </TrackedTextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
