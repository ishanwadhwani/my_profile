import { Reveal } from "@/components/shared/reveal";
import { StackList } from "@/components/shared/stack-list";
import { Section, SectionHeader } from "@/components/ui/section";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" className="border-t border-line">
      <SectionHeader
        index="03"
        eyebrow="Experience"
        title="Full-time roles."
        description="Where I learned to ship on a team, with real data and real deadlines."
      />

      <ol className="space-y-6">
        {experience.map((job, i) => {
          const first = job.roles[0];
          const last = job.roles[job.roles.length - 1];
          return (
            <Reveal as="li" key={job.id} index={i}>
              <article className="grid gap-6 rounded-lg border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[14rem_1fr] lg:gap-10">
                <header className="space-y-2">
                  <h3 className="text-2xl font-semibold text-fg">{job.company}</h3>
                  {job.context ? <p className="text-sm text-muted">{job.context}</p> : null}
                  <p className="font-mono text-[11px] text-subtle">
                    {last?.start} to {first?.end}
                  </p>
                  <p className="font-mono text-[11px] text-subtle">
                    {job.location} &middot; {job.mode}
                  </p>
                </header>

                <div className="space-y-8">
                  {job.roles.map((role) => (
                    <div key={`${role.title}-${role.start}`} className="relative border-l border-line pl-5">
                      <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full border-2 border-surface bg-accent" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="text-lg font-semibold text-fg">{role.title}</h4>
                        <span className="font-mono text-xs text-subtle">
                          {role.start} to {role.end}
                        </span>
                      </div>
                      {role.officialTitle ? (
                        <p className="mt-1 text-[13px] text-subtle">Official title: {role.officialTitle}</p>
                      ) : null}
                      <ul className="mt-4 space-y-2.5">
                        {role.points.map((point) => (
                          <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                            <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <StackList items={job.stack} />
                </div>
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
