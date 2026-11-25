import { ArrowUpRight, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/types";
import { cn } from "@/lib/cn";

type ProjectLinksProps = {
  project: Pick<Project, "live" | "repo" | "title">;
  size?: "sm" | "md";
  className?: string;
};

/**
 * Live and code links for a project.
 * When `live` is empty, a quiet placeholder keeps the space so the layout does not jump later.
 */
export function ProjectLinks({ project, size = "sm", className }: ProjectLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {project.live ? (
        <Button asChild variant="secondary" size={size}>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            Live site <ArrowUpRight aria-hidden />
          </a>
        </Button>
      ) : (
        <Badge variant="outline" size="md" title="Live link coming soon">
          live link soon
        </Badge>
      )}
      {project.repo ? (
        <Button asChild variant="ghost" size={size}>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
            <Code2 aria-hidden /> Code
          </a>
        </Button>
      ) : null}
    </div>
  );
}
