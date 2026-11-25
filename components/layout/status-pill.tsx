import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

export function StatusPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span aria-hidden className="status-ping absolute inline-flex size-full rounded-full bg-ok" />
        <span className="relative inline-flex size-2 rounded-full bg-ok" />
      </span>
      {profile.status}
    </span>
  );
}
