"use client";

import { ArrowUpRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/shared/reveal";
import { kindLabels, projects } from "@/content/projects";
import type { ProjectKind } from "@/content/types";
import { ProjectCard } from "./project-card";

const filters: ("all" | ProjectKind)[] = ["all", "product", "client", "mobile", "concept"];

function isFilter(value: string | null): value is (typeof filters)[number] {
  return value !== null && (filters as string[]).includes(value);
}

export function WorkBrowser() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("type");
  const active = isFilter(raw) ? raw : "all";

  const list = active === "all" ? projects : projects.filter((p) => p.kind === active);
  const main = list.filter((p) => p.kind !== "concept");
  const concepts = list.filter((p) => p.kind === "concept");
  const count = (kind: (typeof filters)[number]) =>
    kind === "all" ? projects.length : projects.filter((p) => p.kind === kind).length;

  function select(next: (typeof filters)[number]) {
    router.replace(next === "all" ? "/work" : `/work?type=${next}`, { scroll: false });
  }

  return (
    <div>
      <div role="toolbar" aria-label="Filter work" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => (
          <Chip key={f} active={active === f} onClick={() => select(f)}>
            {f === "all" ? "All" : kindLabels[f]}
            <span className="opacity-60">{count(f)}</span>
          </Chip>
        ))}
      </div>

      <p className="mt-6 font-mono text-xs text-subtle" aria-live="polite">
        {list.length} {list.length === 1 ? "row" : "rows"} returned
      </p>

      {main.length ? (
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {main.map((project, i) => (
            <Reveal as="li" key={project.slug} index={i % 4} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      ) : null}

      {concepts.length ? (
        <div className={main.length ? "mt-16" : "mt-6"}>
          {main.length ? (
            <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-subtle">Concept studio</h2>
          ) : null}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {concepts.map((project, i) => (
              <Reveal as="li" key={project.slug} index={i % 3} className="h-full">
                <ProjectCard project={project} layout="compact" />
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}

      {active === "all" || active === "concept" ? (
        <aside className="mt-10 flex flex-col gap-4 rounded-lg border border-dashed border-line-strong p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-fg">About the concept studio</p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
              These are sites I designed and built to explore new industries and layouts. They are
              not paid client work. Shots and process live on Dribbble.
            </p>
          </div>
          <a
            href="https://dribbble.com/ishan-wadhwani"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
          >
            See them on Dribbble <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </aside>
      ) : null}
    </div>
  );
}
