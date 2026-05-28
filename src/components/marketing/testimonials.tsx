"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 480;
const STAGGER_MS = 85;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const items = [
  {
    quote:
      "They made our Westlake townhome feel move-in ready again. Clear pricing up front and the crew was respectful of our dog.",
    name: "Amelia R.",
    place: "Westlake",
  },
  {
    quote:
      "We use recurring service in Avon Lake area—communication is easy and the online booking actually saves me time.",
    name: "Marcus T.",
    place: "Avon area",
  },
  {
    quote:
      "Deep clean before listing in Bay Village—photos looked brighter and we booked them again for the new place.",
    name: "Priya S.",
    place: "Bay Village",
  },
] as const;

function initialsFromName(name: string) {
  const clean = name.replace(/\./g, " ").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    const a = parts[0]![0] ?? "";
    const b = parts[parts.length - 1]![0] ?? "";
    return `${a}${b}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

type Props = {
  quoteHref: string;
  bookHref: string;
};

export function Testimonials({ quoteHref, bookHref }: Props) {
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
  const headDelay = reduceMotion ? 0 : 30;
  const cardDelay = (i: number) => (reduceMotion ? 0 : 70 + i * STAGGER_MS);
  const trustDelay = reduceMotion ? 0 : 70 + items.length * STAGGER_MS + 100;
  const ctaDelay = trustDelay + 60;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bsc-section-y border-t border-[var(--bsc-border)]/60 bg-gradient-to-b from-white to-[var(--bsc-surface-warm)]/30"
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
            <span className="text-[var(--bsc-gold)]">·</span> Testimonials
          </p>
          <h2 className="font-heading mt-3 text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[1.9rem] md:text-[2rem] md:leading-tight">
            Trusted by homeowners across Greater Cleveland
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:mt-4 sm:text-base">
            Real feedback from house cleaning customers in Westlake, Bay Village, and the
            Avon, Ohio area—5.0 average for reliability and quality.
          </p>
          <div className="mt-5 flex flex-col gap-1.5 sm:mt-6">
            <div className="flex items-center gap-0.5 text-amber-500/95" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-amber-400/95 text-amber-500"
                  strokeWidth={0.45}
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-[var(--bsc-navy-soft)]">5.0 average rating</p>
            <p className="text-[13px] text-[var(--bsc-slate)]">
              From local customers across Greater Cleveland
            </p>
          </div>
        </div>

        <ul className="mt-8 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6 lg:gap-7" role="list">
          {items.map((t, i) => (
            <li
              key={t.name}
              className={cn(
                "transition-[transform,opacity] duration-500 will-change-transform",
                show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{
                transitionDelay: reduceMotion ? "0ms" : `${cardDelay(i)}ms`,
                transitionDuration: reduceMotion ? "0ms" : "500ms",
                transitionTimingFunction: EASE,
              }}
            >
              <Card className="group flex h-full flex-col border-[var(--bsc-border)]/95 bg-white/95 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover),var(--shadow-sm)]">
                <div className="relative">
                  <span
                    className="font-heading pointer-events-none absolute -left-0.5 -top-0.5 select-none text-4xl leading-none text-[var(--bsc-gold-bright)]/[0.22]"
                    aria-hidden
                  >
                    &ldquo;
                  </span>
                  <p className="relative pl-1 text-[1.0625rem] font-medium leading-[1.68] text-[var(--bsc-navy-ink)] sm:text-[1.08rem]">
                    {t.quote}
                    <span
                      className="ml-0.5 font-heading text-2xl leading-none text-[var(--bsc-gold-bright)]/[0.22]"
                      aria-hidden
                    >
                      &rdquo;
                    </span>
                  </p>
                </div>
                <div className="mt-7 flex gap-3.5 border-t border-[var(--bsc-border)]/80 pt-6">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--bsc-border)]/80 bg-gradient-to-b from-white to-slate-50/90 text-[11px] font-bold tracking-tight text-[var(--bsc-cta-primary)] ring-1 ring-white shadow-[0_1px_2px_rgba(5,13,24,0.04)]"
                    aria-hidden
                  >
                    {initialsFromName(t.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--bsc-navy-ink)]">{t.name}</p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--bsc-slate-muted)]/95">
                      {t.place}
                    </p>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        <p
          className={cn(
            "mx-auto mt-6 max-w-2xl text-center text-[13px] font-medium leading-relaxed text-[var(--bsc-navy-soft)] sm:mt-7 sm:text-sm",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${trustDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
        >
          Consistent 5-star feedback for reliability, communication, and quality
        </p>

        <div
          className={cn(
            "mx-auto mt-7 max-w-2xl text-center sm:mt-8",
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
            Ready to experience the difference?
          </p>
          <div className="mx-auto mt-5 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink
              href={quoteHref}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[8.5rem]"
              trackId="testimonials_get_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto sm:min-w-[7.5rem]"
              trackId="testimonials_book_now"
            >
              Schedule Cleaning
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
