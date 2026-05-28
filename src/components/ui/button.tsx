import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary:
    "bg-[var(--bsc-cta-primary)] text-white shadow-[0_2px_10px_rgba(15,31,53,0.18)] ring-1 ring-[var(--bsc-navy-soft)]/20 hover:bg-[var(--bsc-cta-primary-hover)] hover:shadow-[0_10px_32px_-6px_rgba(15,31,53,0.35)] hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--bsc-navy-soft)] focus-visible:ring-offset-2 active:translate-y-0 active:shadow-[0_4px_14px_rgba(15,31,53,0.2)] transition-[background,box-shadow,transform] duration-200 ease-out",
  secondary:
    "border border-slate-300/90 bg-white text-[var(--bsc-navy-soft)] shadow-[var(--shadow-sm)] hover:-translate-y-0.5 hover:border-slate-400/90 hover:bg-white hover:shadow-[var(--shadow-md)] focus-visible:ring-2 focus-visible:ring-[var(--bsc-navy-soft)]/25 focus-visible:ring-offset-2 active:translate-y-0 active:shadow-[var(--shadow-sm)] transition-[border,box-shadow,background,transform] duration-200 ease-out",
  ghost:
    "text-[var(--bsc-slate)] hover:bg-slate-900/[0.04] hover:text-[var(--bsc-navy-ink)] focus-visible:ring-2 focus-visible:ring-slate-300/50 focus-visible:ring-offset-2 transition-colors duration-200",
  light:
    "bg-white text-[var(--bsc-navy-ink)] shadow-[var(--shadow-md)] ring-1 ring-black/5 hover:bg-slate-50 hover:shadow-[var(--shadow-lg)] hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bsc-navy)] transition-[background,box-shadow,transform] duration-200 ease-out",
  outlineOnDark:
    "border border-white/40 bg-transparent text-white hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-white/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bsc-navy)] transition-[background,border] duration-200",
  accent:
    "border border-[var(--bsc-gold-line)] bg-transparent text-[var(--bsc-gold)] hover:bg-[var(--bsc-gold-muted)] focus-visible:ring-2 focus-visible:ring-[var(--bsc-gold)]/35 focus-visible:ring-offset-2 transition-[background] duration-200",
} as const;

const sizes = {
  sm: "min-h-[2.75rem] h-11 px-4 text-[12px] font-bold rounded-[10px] tracking-wide",
  md: "min-h-[3rem] h-12 px-5 text-[13px] font-bold rounded-[11px] tracking-wide",
  lg: "min-h-[3rem] h-12 px-6 sm:px-7 text-[15px] font-bold rounded-xl tracking-wide",
} as const;

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex touch-manipulation items-center justify-center gap-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex touch-manipulation items-center justify-center gap-2 focus-visible:outline-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
