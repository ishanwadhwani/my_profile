import { Section, SectionHeader } from "@/components/ui/section";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <Section id="about" className="border-t border-line">
      <SectionHeader index="02" eyebrow="About" title="Two jobs that make each other better." />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {profile.about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <dl className="h-fit divide-y divide-line rounded-lg border border-line bg-surface">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{fact.label}</dt>
              <dd className="text-right text-sm text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
