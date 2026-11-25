import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cva } from "class-variance-authority";
import { Badge } from "@/components/ui/badge";
import { ProjectLinks } from "@/components/shared/project-links";
import { ScreenshotFrame } from "@/components/shared/screenshot-frame";
import { StackList } from "@/components/shared/stack-list";
import { kindLabels } from "@/content/projects";
import type { Project } from "@/content/types";
import { cn } from "@/lib/cn";
import { CoverPlaceholder } from "./cover-placeholder";

const cardStyles = cva(
  "group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-soft",
  {
    variants: {
      layout: {
        feature: "lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-stretch",
        default: "",
        compact: "",
      },
    },
    defaultVariants: { layout: "default" },
  },
);

type ProjectCardProps = {
  project: Project;
  layout?: "feature" | "default" | "compact";
  priority?: boolean;
  className?: string;
};

export function ProjectCard({ project, layout = "default", priority, className }: ProjectCardProps) {
  const hasCase = Boolean(project.caseStudy);
  const showMedia = layout !== "compact";

  return (
    <article className={cn(cardStyles({ layout }), className)}>
      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", layout === "feature" && "lg:p-8")}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={project.kind === "concept" ? "data" : "neutral"}>{kindLabels[project.kind]}</Badge>
          {project.status ? <Badge variant="outline">{project.status}</Badge> : null}
          <span className="ml-auto font-mono text-[11px] text-subtle">{project.year}</span>
        </div>

        <h3
          className={cn(
            "mt-5 font-semibold leading-tight text-fg",
            layout === "feature" ? "text-2xl sm:text-3xl" : layout === "compact" ? "text-lg" : "text-xl",
          )}
        >
          {hasCase ? (
            <Link href={`/work/${project.slug}`} className="outline-none after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-2 text-[15px] font-medium text-muted">{project.tagline}</p>
        {layout !== "compact" ? (
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.summary}</p>
        ) : null}

        <StackList items={project.stack} max={layout === "compact" ? 3 : 6} className="mt-5" />

        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <ProjectLinks project={project} />
          {hasCase ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg">
              Read case study
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          ) : null}
        </div>
      </div>

      {showMedia ? (
        <div
          className={cn(
            "border-t border-line bg-bg/60 p-4 sm:p-5",
            layout === "feature" && "lg:flex lg:items-center lg:border-l lg:border-t-0 lg:p-8",
          )}
        >
          {project.cover ? (
            <ScreenshotFrame
              shot={project.cover}
              priority={priority}
              sizes={layout === "feature" ? "(max-width: 1024px) 100vw, 640px" : "(max-width: 768px) 100vw, 520px"}
              className="w-full transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          ) : (
            <CoverPlaceholder project={project} />
          )}
        </div>
      ) : null}
    </article>
  );
}
