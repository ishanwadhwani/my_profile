import { Award, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeader } from "@/components/ui/section";
import { certs } from "@/content/certs";
import { skills } from "@/content/skills";

export function SkillsSection() {
  return (
    <Section id="skills" className="border-t border-line">
      <SectionHeader
        index="05"
        eyebrow="Toolbox"
        title="What I work with."
        description="Grouped by where it sits in the stack. Everything here has shipped to production at least once."
      />

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((group) => (
            <div key={group.id} className="grid gap-3 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle sm:pt-1.5">
                {group.label}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge size="md" className="font-sans text-[13px] tracking-normal text-fg">
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div id="certifications" className="scroll-mt-24">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Certifications</h3>
          <ul className="mt-4 space-y-3">
            {certs.map((cert) => (
              <li key={cert.name} className="rounded-lg border border-line bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
                    <Award aria-hidden className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug text-fg">{cert.name}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {cert.issuer} &middot; {cert.issued}
                      {cert.expires ? ` (valid to ${cert.expires})` : ""}
                    </p>
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                      >
                        Verify <ArrowUpRight aria-hidden className="size-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
