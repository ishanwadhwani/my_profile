import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ishan Wadhwani, home"
      className={cn("group inline-flex items-center gap-2.5 text-fg", className)}
    >
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-md bg-fg font-mono text-[13px] font-medium text-bg transition-colors group-hover:bg-accent group-hover:text-accent-fg"
      >
        iw
      </span>
      <span className="font-display text-[15px] font-semibold tracking-tight">
        Ishan Wadhwani
      </span>
    </Link>
  );
}
