"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { profile, socials } from "@/content/profile";
import { navLinks } from "./nav-links";
import { StatusPill } from "./status-pill";
import { ThemeSwitcher } from "./theme-switcher";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu aria-hidden />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-bg/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-sm flex-col border-l border-line bg-bg p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              Menu
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X aria-hidden />
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Site navigation and settings</Dialog.Description>

          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-2xl font-semibold text-fg"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Theme</p>
            <ThemeSwitcher withLabels />
          </div>

          <div className="mt-auto space-y-4 pt-8">
            <StatusPill />
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {socials
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden className="size-3.5" />
                  </a>
                ))}
            </div>
            <Button asChild variant="primary" className="w-full">
              <a href={`mailto:${profile.email}`}>Email me</a>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
