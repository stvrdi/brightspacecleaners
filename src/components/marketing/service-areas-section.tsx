"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { TrackedTextLink } from "@/components/analytics/tracked-text-link";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils/cn";
import { Clock, UserCheck, Waypoints } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 480;
const STAGGER_MS = 45;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

const TRUST_ROW = [
  { label: "Local, vetted teams", icon: UserCheck },
  { label: "On-time arrivals", icon: Clock },
  { label: "Efficient local routing", icon: Waypoints },
] as const;

type Props = {
  cities: string[];
  quoteHref: string;
  bookHref: string;
};

function quoteHrefForCity(quoteHref: string, city: string) {
  const sep = quoteHref.includes("?") ? "&" : "?";
  return `${quoteHref}${sep}from=service-areas&city=${encodeURIComponent(city)}`;
}

export function ServiceAreasSection({ cities, quoteHref, bookHref }: Props) {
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
  const supportDelay = reduceMotion
    ? 0
    : 40 + (cities.length + 1) * STAGGER_MS + 80;
  const trustDelay = supportDelay + 50;
  const ctaDelay = trustDelay + 60;

  return (
    <section
      id="service-areas"
      ref={sectionRef}
      className="bsc-section-y relative border-y border-[var(--bsc-border)]/80 bg-gradient-to-b from-[var(--bsc-surface-warm)]/35 via-white to-white"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--bsc-gold-line)]/45 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "transition-[opacity,transform]",
            !show && !reduceMotion && "translate-y-3 opacity-0",
            show && "translate-y-0 opacity-100",
          )}
          style={{
            transitionDuration: reduceMotion ? "0ms" : `${DURATION_MS}ms`,
            transitionTimingFunction: EASE,
            transitionDelay: reduceMotion ? "0ms" : `${headDelay}ms`,
          }}
        >
          <SectionHeading
            eyebrow="Service areas"
            title="Cleaning services across Greater Cleveland"
            description="We serve homes on the West Side and throughout Northeast Ohio with efficient, on-time scheduling you can count on."
            className="max-w-2xl"
          />
        </div>

        <p className="mt-6 max-w-3xl text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-[16px]">
          We provide house cleaning services across Greater Cleveland, including Westlake,
          Avon, Bay Village, North Olmsted, and Strongsville. Need a cleaning service in
          Avon, Ohio, or home cleaning in Bay Village? Tap your city, then <TrackedTextLink
            className="font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-2"
            href={quoteHref}
            trackId="service_areas_seo_quote"
          >
            request a quote
          </TrackedTextLink>{" "}
          to confirm we cover your area.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2" role="list">
          {cities.map((city, i) => (
            <li
              key={city}
              className={cn(
                "transition-[opacity,transform] duration-500 will-change-transform",
                show ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0",
              )}
              style={{
                transitionDelay: reduceMotion
                  ? "0ms"
                  : `${40 + i * STAGGER_MS}ms`,
                transitionDuration: reduceMotion ? "0ms" : "500ms",
                transitionTimingFunction: EASE,
              }}
            >
              <TrackedTextLink
                href={quoteHrefForCity(quoteHref, city)}
                trackId="service_area_city_chip"
                className="group inline-flex cursor-pointer rounded-full border border-[var(--bsc-border)]/95 bg-white px-4 py-2.5 text-[13px] font-medium text-[var(--bsc-slate)] shadow-[0_1px_2px_rgba(5,13,24,0.04)] transition-[transform,box-shadow,border-color,background-color,color] duration-200 will-change-transform hover:-translate-y-0.5 hover:border-[var(--bsc-gold-line)]/50 hover:bg-white hover:text-[var(--bsc-navy-ink)] hover:shadow-[0_8px_20px_-8px_rgba(5,13,24,0.1),0_0_0_1px_rgba(110,95,48,0.12)]"
              >
                <span
                  className="mr-0.5 text-[9px] font-bold text-[var(--bsc-gold-bright)] opacity-90 transition-opacity group-hover:opacity-100"
                  aria-hidden
                >
                  ·
                </span>
                {city}
              </TrackedTextLink>
            </li>
          ))}
        </ul>

        <p
          className={cn(
            "mt-6 max-w-2xl text-[14px] leading-relaxed text-[var(--bsc-slate)] sm:text-[15px]",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${supportDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
        >
          <span className="text-[var(--bsc-navy-ink)]/95">Don&rsquo;t see your area?</span>{" "}
          <span className="font-semibold text-[var(--bsc-navy-soft)]">
            Request a quote&mdash;we may still be able to help.
          </span>
        </p>

        <div
          className={cn(
            "mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 border-t border-[var(--bsc-border)]/50 pt-8",
            "text-center text-[12px] font-semibold text-[var(--bsc-navy-soft)]",
            "transition-[opacity,transform] duration-500",
            show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
          style={{
            transitionDelay: reduceMotion ? "0ms" : `${trustDelay}ms`,
            transitionDuration: reduceMotion ? "0ms" : "500ms",
            transitionTimingFunction: EASE,
          }}
          role="list"
        >
          {TRUST_ROW.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center justify-center gap-1.5" role="listitem">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bsc-gold-muted)]/90 text-[var(--bsc-gold-bright)] ring-1 ring-[var(--bsc-gold-line)]/25">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />
              </span>
              {label}
            </div>
          ))}
        </div>

        <div
          className={cn(
            "mx-auto mt-10 max-w-2xl text-center sm:mt-12",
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
            Check availability in your area
          </p>
          <div className="mx-auto mt-5 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3.5">
            <TrackedButtonLink
              href={quoteHref}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto sm:min-w-[8.5rem]"
              trackId="service_areas_get_quote"
            >
              Get a Quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={bookBase}
              size="lg"
              variant="secondary"
              className="w-full text-[var(--bsc-navy-soft)] sm:w-auto sm:min-w-[7.5rem]"
              trackId="service_areas_book_now"
            >
              Book Online
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
