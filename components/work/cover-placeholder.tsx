import type { Project } from "@/content/types";

/**
 * Shown where a project has no screenshot yet.
 * A typographic tile, so cards keep the same shape and nothing looks missing.
 */
export function CoverPlaceholder({ project }: { project: Pick<Project, "title" | "stack" | "slug"> }) {
  return (
    <div
      aria-hidden
      className="bg-grid relative flex aspect-[16/8] w-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-elevated p-5"
    >
      <span className="font-mono text-[11px] text-subtle">/{project.slug}</span>
      <span className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-none tracking-tight text-fg/15">
        {project.title}
      </span>
      <span className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-subtle">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </span>
    </div>
  );
}
