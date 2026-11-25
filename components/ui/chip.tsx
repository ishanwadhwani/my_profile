import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const chipVariants = cva(
  [
    "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 font-mono text-xs",
    "transition-colors duration-150",
  ],
  {
    variants: {
      active: {
        true: "border-fg bg-fg text-bg",
        false: "border-line bg-surface text-muted hover:border-line-strong hover:text-fg",
      },
    },
    defaultVariants: { active: false },
  },
);

type ChipProps = Omit<ComponentProps<"button">, "type"> & VariantProps<typeof chipVariants>;

/** Toggle chip used for filters. */
export function Chip({ className, active, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active ?? false}
      className={cn(chipVariants({ active }), className)}
      {...props}
    />
  );
}
