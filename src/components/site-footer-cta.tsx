"use client";

import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { cn } from "@/lib/utils/cn";
import { useEffect, useRef, useState } from "react";

const DURATION_MS = 520;
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

type Props = {
  quotePath: string;
  bookPath: string;
};

export function SiteFooterCta({ quotePath, bookPath }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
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
    const el = ref.current;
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
      { threshold: 0.08, rootMargin: "0px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  const show = reduceMotion || inView;
  const book = bookPath || "/book-now";

  return (
    <div
      ref={ref}
      className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(154,123,45,0.1),transparent_50%)] px-4 py-10 sm:px-6 sm:py-12"
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:gap-8 md:flex-row md:items-end md:gap-10 lg:px-2",
          "transition-[opacity,transform] duration-500 will-change-transform",
          show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        )}
        style={{
          transitionDuration: reduceMotion ? "0ms" : `${DURATION_MS}ms`,
          transitionTimingFunction: EASE,
        }}
      >
        <div className="max-w-xl">
          <h2 className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[1.8rem] sm:leading-tight md:text-[2rem]">
            Ready for a brighter home this week?
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-slate-400 sm:mt-3 sm:text-base">
            Get a custom quote or book instantly with live availability.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:min-w-[16rem] sm:max-w-sm">
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-end sm:gap-3.5">
            <TrackedButtonLink
              href={quotePath}
              variant="light"
              size="lg"
              className="w-full min-w-0 sm:w-auto sm:min-w-[10.5rem] font-bold shadow-[0_4px_18px_rgba(0,0,0,0.18)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_28px_rgba(0,0,0,0.22)] active:translate-y-0"
              trackId="footer_cta_get_quote"
            >
              Get a quote
            </TrackedButtonLink>
            <TrackedButtonLink
              href={book}
              variant="outlineOnDark"
              size="lg"
              className="w-full min-w-0 sm:w-auto sm:min-w-[8.5rem] font-bold transition-[transform,background,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08] active:translate-y-0"
              trackId="footer_cta_book_now"
            >
              Schedule Cleaning
            </TrackedButtonLink>
          </div>
          <p className="pl-0.5 text-center text-[12px] font-medium text-slate-500 sm:text-right sm:text-slate-500/95">
            Takes less than 2 minutes · No obligation
          </p>
        </div>
      </div>
    </div>
  );
}
