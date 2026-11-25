"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useAudience } from "@/components/layout/audience";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { ProjectCard } from "@/components/work/project-card";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  const [audience] = useAudience();

  const featured = projects
    .filter((p) => p.featured?.[audience] !== undefined)
    .sort((a, b) => (a.featured?.[audience] ?? 99) - (b.featured?.[audience] ?? 99));

  const [lead, ...rest] = featured;

  return (
    <Section id="work">
      <SectionHeader
        index="01"
        eyebrow="Selected work"
        title={audience === "hiring" ? "Things I built and can talk about for an hour." : "Work for clients, and work of my own."}
        description="The few projects that show the most. Each one has a short write-up of the problem, the decisions and the result."
        action={
          <Button asChild variant="outline">
            <Link href="/work">
              All work <ArrowRight aria-hidden />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-5">
        {lead ? (
          <Reveal>
            <ProjectCard project={lead} layout="feature" priority />
          </Reveal>
        ) : null}
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.slug} index={i + 1} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
