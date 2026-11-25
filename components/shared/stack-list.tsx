import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

export function StackList({ items, className, max }: { items: string[]; className?: string; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Tech stack">
      {shown.map((item) => (
        <li key={item}>
          <Badge>{item}</Badge>
        </li>
      ))}
      {rest > 0 ? (
        <li>
          <Badge variant="outline">+{rest}</Badge>
        </li>
      ) : null}
    </ul>
  );
}
