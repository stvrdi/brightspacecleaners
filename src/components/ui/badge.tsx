import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function Badge({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--bsc-navy-soft)] shadow-[var(--shadow-sm)] backdrop-blur-sm",
        "ring-1 ring-inset ring-[var(--bsc-gold-line)]/28",
        className,
      )}
      {...props}
    />
  );
}
