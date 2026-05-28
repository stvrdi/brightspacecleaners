"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { cn } from "@/lib/utils/cn";
import { Calendar, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 480;
const STAGGER_MS = 100;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const items: {
  icon: typeof ShieldCheck;
  title: string;
  body: string;
}[] = [
  {
    icon: ShieldCheck,
    title: "Transparent, upfront pricing",
    body: "See starting prices first—your quote locks in the details with our team.",
  },
  {
    icon: Sparkles,
    title: "Real-time online booking",
    body: "Pick from live openings and finish checkout without back-and-forth calls.",
  },
  {
    icon: Calendar,
    title: "Confirmed appointments, no guesswork",
    body: "Get clear confirmations and reminders you can count on for your day.",
  },
  {
    icon: MapPin,
    title: "Built for Greater Cleveland homes",
    body: "West Side routes, realistic windows, and honest service-area fit.",
  },
];

type Props = {
  quoteHref: string;
  bookHref: string;
};

export function HeroTrustFeatures({ quoteHref, bookHref }: Props) {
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
  const baseDelay = (i: number) => (reduceMotion ? 0 : 60 + i * STAGGER_MS);
  const ctaDelay = reduceMotion ? 0 : 60 + items.length * STAGGER_MS + 80;

  return (
    <section
      id="trust-features"
      ref={sectionRef}
      className="border-b border-[var(--bsc-border)] bg-gradient-to-b from-[var(--bsc-surface-warm)]/85 via-[var(--bsc-surface)]/95 to-[#f0f2f5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-20 lg:px-8">
        <div
          className={cn(
            "transition-[opacity,transform]",
            !show && !reduceMotion && "translate-y-3 opacity-0",
            show && "translate-y-0 opacity-100",
          )}
          style={{
            transitionDuration: reduceMotion ? "0ms" : `${DURATION_MS}ms`,
            transitionTimingFunction: EASE,
          }}
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[1.7rem] md:text-3xl">
              Everything you need for a smooth, reliable clean
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
              From house cleaning in Westlake to the West Side of Cleveland, clear next
              steps, local route expertise, and secure booking you can trust.
            </p>
          </div>
        </div>

        <div
          className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 md:mt-12 lg:mt-14 lg:grid-cols-4 lg:gap-5"
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-[var(--bsc-border)]/95 bg-white p-6 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_1px_3px_rgba(5,13,24,0.05),0_12px_32px_-16px_rgba(5,13,24,0.1)] will-change-transform",
                  "transition-[transform,box-shadow,opacity] duration-500",
                  "hover:-translate-y-1 hover:shadow-[0_16px_40px_-18px_rgba(5,13,24,0.14),var(--shadow-md)]",
                  show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{
                  transitionDelay: reduceMotion ? "0ms" : `${baseDelay(i)}ms`,
                  transitionDuration: reduceMotion ? "0ms" : "500ms",
                  transitionTimingFunction: EASE,
                }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--bsc-gold-line)]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bsc-cta-primary)]/10 text-[var(--bsc-cta-primary)] ring-1 ring-[var(--bsc-cta-primary)]/12 transition-transform duration-500",
                    show ? "scale-100" : "scale-95",
                  )}
                  style={{
                    transitionDelay: reduceMotion ? "0ms" : `${baseDelay(i) + 50}ms`,
                    transitionDuration: reduceMotion ? "0ms" : "500ms",
                    transitionTimingFunction: EASE,
                  }}
                >
                  <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={1.9} aria-hidden />
                </div>
                <h3 className="font-heading mt-4 text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[var(--bsc-navy-ink)] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[var(--bsc-slate)]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className={cn(
            "mx-auto mt-12 max-w-2xl text-center sm:mt-14",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${ctaDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
        >
          <p className="text-[15px] font-medium leading-relaxed text-[var(--bsc-navy-soft)] sm:text-base">
            Ready to get started? Get a quote in minutes or book your cleaning today.
          </p>
          <div className="mx-auto mt-5 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink
              href={quoteHref}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[8.5rem]"
              trackId="trust_section_get_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookHref}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[7.5rem]"
              trackId="trust_section_book_now"
            >
              Request Cleaning
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
