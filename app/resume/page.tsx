import { Download, Printer } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/shared/print-button";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { certs } from "@/content/certs";
import { experience } from "@/content/experience";
import { freelance } from "@/content/freelance";
import { education, profile, socials } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}: Snowflake data engineer at Accenture and full-stack product builder.`,
  alternates: { canonical: "/resume" },
};

function Heading({ children }: { children: string }) {
  return (
    <h2 className="border-b border-line pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const ownProducts = projects.filter((p) => p.kind === "product").slice(0, 3);

  return (
    <Container size="md" className="py-12 sm:py-16 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="font-mono text-xs text-subtle">resume.md, kept in sync with this site</p>
        <div className="flex gap-2">
          <PrintButton variant="ghost" size="sm">
            <Printer aria-hidden /> Print
          </PrintButton>
          <Button asChild size="sm">
            <a href={profile.resumePdf} target="_blank" rel="noopener noreferrer">
              <Download aria-hidden /> PDF
            </a>
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-6 sm:p-10 print:border-0 print:bg-transparent print:p-0">
        <header className="space-y-3">
          <h1 className="text-4xl font-semibold text-fg">{profile.name}</h1>
          <p className="text-lg text-muted">Data Engineer (Snowflake) and full-stack developer</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            <li>{profile.location}</li>
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} className="underline decoration-line-strong underline-offset-4 hover:text-fg">
                  {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-10 space-y-10">
          <section className="space-y-4">
            <Heading>Experience</Heading>
            {experience.map((job) => (
              <div key={job.id} className="space-y-4">
                {job.roles.map((role) => (
                  <div key={role.start} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-base font-semibold text-fg">
                        {role.title}, {job.company}
                      </h3>
                      <span className="font-mono text-xs text-subtle">
                        {role.start} to {role.end}
                      </span>
                    </div>
                    <p className="text-[13px] text-subtle">
                      {[role.officialTitle, job.context, job.location].filter(Boolean).join(" · ")}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-line-strong">
                      {role.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <Heading>Freelance</Heading>
            {freelance.map((gig) => (
              <div key={gig.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-base font-semibold text-fg">
                    {gig.client}: {gig.what}
                  </h3>
                  <span className="font-mono text-xs text-subtle">
                    {gig.start} to {gig.end}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-line-strong">
                  {gig.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <Heading>Products</Heading>
            {ownProducts.map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <h3 className="text-base font-semibold text-fg">
                  {p.caseStudy ? (
                    <Link href={`/work/${p.slug}`} className="underline decoration-line-strong underline-offset-4">
                      {p.title}
                    </Link>
                  ) : (
                    p.title
                  )}
                  <span className="font-normal text-subtle"> · {p.stack.slice(0, 4).join(", ")}</span>
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.summary}</p>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <Heading>Skills</Heading>
            <dl className="space-y-2 text-[15px]">
              {skills.map((g) => (
                <div key={g.id} className="grid gap-1 sm:grid-cols-[7rem_1fr]">
                  <dt className="font-medium text-fg">{g.label}</dt>
                  <dd className="text-muted">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="grid gap-10 sm:grid-cols-2">
            <section className="space-y-3">
              <Heading>Certifications</Heading>
              <ul className="space-y-2 text-[15px]">
                {certs.map((c) => (
                  <li key={c.name}>
                    <span className="font-medium text-fg">{c.name}</span>
                    <span className="text-muted">
                      , {c.issuer}, {c.issued}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="space-y-3">
              <Heading>Education</Heading>
              <p className="text-[15px] font-medium text-fg">{education.degree}</p>
              <p className="text-[15px] text-muted">
                {education.school}, {education.period}
              </p>
              <p className="text-[13px] leading-relaxed text-subtle">{education.note}</p>
            </section>
          </div>
        </div>
      </div>
    </Container>
  );
}
