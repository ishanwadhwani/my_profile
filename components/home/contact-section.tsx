import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/shared/copy-email-button";
import { Section, SectionHeader } from "@/components/ui/section";
import { socials } from "@/content/profile";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <Section id="contact" className="border-t border-line">
      <SectionHeader
        index="06"
        eyebrow="Contact"
        title="Have a role or a project in mind?"
        description="Email is fastest. The form lands in the same inbox."
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Email</p>
            <CopyEmailButton size="lg" className="w-full justify-start sm:w-auto" />
          </div>
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Elsewhere</p>
            <ul className="divide-y divide-line border-y border-line">
              {socials
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="text-fg">{s.label}</span>
                      <span className="flex items-center gap-2 font-mono text-xs text-subtle group-hover:text-fg">
                        {s.handle}
                        <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
