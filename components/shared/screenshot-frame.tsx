import Image from "next/image";
import type { Screenshot } from "@/content/types";
import { cn } from "@/lib/cn";

type ScreenshotFrameProps = {
  shot: Screenshot;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Show a small browser bar on top. */
  chrome?: boolean;
};

export function ScreenshotFrame({
  shot,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 60vw",
  chrome = true,
}: ScreenshotFrameProps) {
  return (
    <figure className={cn("overflow-hidden rounded-lg border border-line bg-elevated shadow-soft", className)}>
      {chrome ? (
        <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-line bg-surface px-3">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
      ) : null}
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
      {shot.caption ? (
        <figcaption className="border-t border-line px-4 py-3 text-[13px] leading-relaxed text-muted">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
