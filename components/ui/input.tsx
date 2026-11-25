import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const fieldControl = cva(
  [
    "w-full rounded-md border bg-elevated px-3.5 text-[15px] text-fg placeholder:text-subtle",
    "transition-[border-color,box-shadow] duration-150",
    "focus-visible:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/15",
    "disabled:cursor-not-allowed disabled:opacity-60",
  ],
  {
    variants: {
      invalid: {
        true: "border-accent",
        false: "border-line hover:border-line-strong",
      },
    },
    defaultVariants: { invalid: false },
  },
);

type InputProps = ComponentProps<"input"> & { invalid?: boolean };

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(fieldControl({ invalid }), "h-11", className)}
      {...props}
    />
  );
}

type TextareaProps = ComponentProps<"textarea"> & { invalid?: boolean };

export function Textarea({ className, invalid, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(fieldControl({ invalid }), "min-h-36 resize-y py-3 leading-relaxed", className)}
      {...props}
    />
  );
}
