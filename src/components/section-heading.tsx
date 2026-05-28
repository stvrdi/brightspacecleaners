import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
          <span className="text-[var(--bsc-gold)]">·</span> {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading mt-2.5 text-balance text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--bsc-navy)] sm:mt-3 sm:text-[1.9rem] md:text-[2rem] md:leading-[1.2]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-pretty text-[15px] leading-[1.65] text-[var(--bsc-slate)] sm:mt-4 sm:text-base sm:leading-[1.65] md:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
