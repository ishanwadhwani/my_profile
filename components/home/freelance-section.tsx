import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { StackList } from "@/components/shared/stack-list";
import { Section, SectionHeader } from "@/components/ui/section";
import { freelance } from "@/content/freelance";

export function FreelanceSection() {
  return (
    <Section id="freelance" className="border-t border-line">
      <SectionHeader
        index="04"
        eyebrow="Freelance"
        title="Client work, alongside everything else."
        description="Four clients since 2022, from a first frontend gig in college to two years on a lending platform."
      />

      <ol className="grid gap-5 md:grid-cols-2">
        {freelance.map((gig, i) => (
          <Reveal as="li" key={gig.id} index={i} className="h-full">
            <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold text-fg">{gig.client}</h3>
                <span className="shrink-0 font-mono text-[11px] text-subtle">
                  {gig.start} to {gig.end}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{gig.what}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{gig.summary}</p>
              <ul className="mt-4 space-y-2">
                {gig.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-line-strong" />
                    {point}
                  </li>
                ))}
              </ul>
              <StackList items={gig.stack} className="mt-5" />
              {gig.caseStudy || gig.links?.length ? (
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm">
                  {gig.caseStudy ? (
                    <Link
                      href={`/work/${gig.caseStudy}`}
                      className="inline-flex items-center gap-1.5 font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      Read case study <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  ) : null}
                  {gig.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted hover:text-fg"
                    >
                      {link.label} <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
