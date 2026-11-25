import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Kbd } from "@/components/ui/kbd";
import { profile, socials } from "@/content/profile";
import { navLinks } from "./nav-links";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line print:hidden">
      <Container className="grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="font-display text-lg font-semibold text-fg">{profile.name}</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{profile.roleLine}</p>
          <p className="hidden items-center gap-1.5 font-mono text-[11px] text-subtle lg:flex">
            Press <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd> anywhere to jump around.
          </p>
        </div>
        <nav aria-label="Footer" className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Site</p>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block text-sm text-muted hover:text-fg">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Elsewhere</p>
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              {...(s.id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="block text-sm text-muted hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>
          &copy; {year} {profile.name}. {profile.location}.
        </span>
        <span>Built with Next.js and Tailwind. No templates were harmed.</span>
      </Container>
    </footer>
  );
}
