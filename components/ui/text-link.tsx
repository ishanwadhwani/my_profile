import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type TextLinkProps = ComponentProps<typeof Link> & {
  external?: boolean;
};

/** Inline link with an underline that turns accent on hover. */
export function TextLink({ className, external, children, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-1 text-fg underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:decoration-accent",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external ? <ArrowUpRight aria-hidden className="size-3.5 text-subtle" /> : null}
    </Link>
  );
}
