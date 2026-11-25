import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const cardVariants = cva("rounded-lg border", {
  variants: {
    variant: {
      default: "border-line bg-surface",
      elevated: "border-line bg-elevated shadow-soft",
      outline: "border-line bg-transparent",
      ghost: "border-transparent bg-transparent",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-5 sm:p-6",
      lg: "p-6 sm:p-8",
    },
    interactive: {
      true: "transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft",
      false: "",
    },
  },
  defaultVariants: { variant: "default", padding: "md", interactive: false },
});

export type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, variant, padding, interactive, ...props }: CardProps) {
  return (
    <div className={cn(cardVariants({ variant, padding, interactive }), className)} {...props} />
  );
}
