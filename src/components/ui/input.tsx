import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-inner shadow-slate-100 placeholder:text-slate-400 focus:border-[var(--bsc-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--bsc-blue)]/25",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-inner shadow-slate-100 placeholder:text-slate-400 focus:border-[var(--bsc-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--bsc-blue)]/25",
        className,
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium text-slate-700", className)}
      {...props}
    />
  );
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-[var(--bsc-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--bsc-blue)]/25",
        className,
      )}
      {...props}
    />
  );
}
