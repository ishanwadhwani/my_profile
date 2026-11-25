import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container, type ContainerProps } from "./container";

type SectionProps = ComponentProps<"section"> & {
  containerSize?: ContainerProps["size"];
};

/** Page section with consistent vertical rhythm. */
export function Section({ className, containerSize, children, ...props }: SectionProps) {
  return (
    <section className={cn("scroll-mt-20 py-20 sm:py-28", className)} {...props}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  /** Short label, for example "02". Shown in mono before the eyebrow. */
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
          {index ? <span className="text-accent">{index}</span> : null}
          {index ? <span aria-hidden className="h-px w-6 bg-line-strong" /> : null}
          <span>{eyebrow}</span>
        </p>
        <h2 className="mt-4 text-3xl font-semibold leading-[1.1] text-fg sm:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
