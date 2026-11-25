import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectLinks } from "@/components/shared/project-links";
import { Reveal } from "@/components/shared/reveal";
import { ScreenshotFrame } from "@/components/shared/screenshot-frame";
import { StackList } from "@/components/shared/stack-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { caseStudies, getProject, kindLabels } from "@/content/projects";
import type { CaseStudyBlock } from "@/content/types";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Case study`,
      description: project.tagline,
      images: project.cover ? [{ url: project.cover.src, width: project.cover.width, height: project.cover.height }] : undefined,
    },
  };
}

function Block({ block }: { block: CaseStudyBlock }) {
  const heading = <h2 className="text-2xl font-semibold text-fg sm:text-3xl">{block.heading}</h2>;

  switch (block.type) {
    case "text":
      return (
        <section className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-12">
          {heading}
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {block.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-12">
          {heading}
          <ol className="space-y-4">
            {block.items.map((item, i) => (
              <li key={item} className="flex gap-4 text-base leading-relaxed text-muted">
                <span className="mt-0.5 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "facts":
      return (
        <section className="space-y-6">
          {heading}
          <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {block.items.map((f) => (
              <div key={f.label} className="bg-surface p-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{f.label}</dt>
                <dd className="mt-1 text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "gallery":
      return (
        <section className="space-y-8">
          {heading}
          <div className="grid gap-6 md:grid-cols-2">
            {block.shots.map((shot, i) => (
              <Reveal key={shot.src} index={i % 2} className={i === 0 ? "md:col-span-2" : undefined}>
                <ScreenshotFrame shot={shot} sizes={i === 0 ? "(max-width: 768px) 100vw, 1100px" : "(max-width: 768px) 100vw, 540px"} />
              </Reveal>
            ))}
          </div>
        </section>
      );
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseStudy) notFound();

  const { caseStudy } = project;
  const index = caseStudies.findIndex((p) => p.slug === project.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <Container className="pb-12 pt-10 sm:pt-14">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/work">
            <ArrowLeft aria-hidden /> All work
          </Link>
        </Button>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Badge>{kindLabels[project.kind]}</Badge>
          {project.status ? <Badge variant="outline">{project.status}</Badge> : null}
        </div>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.3rem,5.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-fg">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{project.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">Role</dt>
            <dd className="mt-1 text-sm text-fg">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">When</dt>
            <dd className="mt-1 text-sm text-fg">{project.year}</dd>
          </div>
          <div className="col-span-2">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">Links</dt>
            <dd className="mt-2">
              <ProjectLinks project={project} />
            </dd>
          </div>
        </dl>
      </Container>

      {project.cover ? (
        <Container className="pb-4">
          <ScreenshotFrame shot={project.cover} priority sizes="(max-width: 1200px) 100vw, 1100px" />
        </Container>
      ) : null}

      <Container size="md" className="space-y-20 py-16 sm:py-24">
        <section className="space-y-10">
          <p className="text-xl leading-relaxed text-fg sm:text-2xl">{caseStudy.intro}</p>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
            {caseStudy.outcome.map((o) => (
              <div key={o.label} className="bg-surface p-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{o.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold leading-snug text-fg">{o.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {caseStudy.blocks.map((block) => (
          <Block key={block.heading} block={block} />
        ))}

        <section className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-12">
          <h2 className="text-2xl font-semibold text-fg sm:text-3xl">Stack</h2>
          <StackList items={project.stack} />
        </section>
      </Container>

      {next && next.slug !== project.slug ? (
        <div className="border-t border-line">
          <Container className="flex flex-col gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Next case study</p>
              <p className="mt-2 text-2xl font-semibold text-fg">{next.title}</p>
            </div>
            <Button asChild size="lg" variant="outline">
              <Link href={`/work/${next.slug}`}>
                Read it <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Container>
        </div>
      ) : null}
    </article>
  );
}
