import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function Card({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--bsc-border)]/95 bg-[var(--bsc-elevated)]/97 p-5 shadow-[var(--shadow-card)] backdrop-blur-[2px] sm:p-6 md:p-7",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "font-heading text-lg font-semibold tracking-[-0.02em] text-[var(--bsc-navy)]",
        className,
      )}
      {...props}
    />
  );
}
