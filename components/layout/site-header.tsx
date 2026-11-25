"use client";

import { Command as CommandIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/cn";
import { useCommandMenu } from "./command-menu";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { navLinks } from "./nav-links";
import { ThemeSwitcher } from "./theme-switcher";

export function SiteHeader() {
  const pathname = usePathname();
  const { open } = useCommandMenu();

  return (
    <header className="sticky top-0 z-50 print:hidden border-b border-line/70 bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/65">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = link.href === "/work" ? pathname.startsWith("/work") : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg",
                  active && "text-fg",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={open}
            className="hidden gap-2 pr-1.5 text-muted lg:inline-flex"
            aria-label="Open command menu"
          >
            <CommandIcon aria-hidden />
            <span>Menu</span>
            <span className="flex gap-0.5">
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </span>
          </Button>
          <ThemeSwitcher className="hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
