import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-mono text-[11px] leading-none tracking-wide [&_svg]:size-3",
  {
    variants: {
      variant: {
        neutral: "border-line bg-surface text-muted",
        outline: "border-line-strong text-muted",
        accent: "border-transparent bg-accent-soft text-accent",
        data: "border-transparent bg-data-soft text-data",
        solid: "border-transparent bg-fg text-bg",
      },
      size: {
        sm: "h-6 px-2",
        md: "h-7 px-2.5",
      },
    },
    defaultVariants: { variant: "neutral", size: "sm" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
