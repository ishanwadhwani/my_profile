"use client";

import { ArrowRight, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useAudience } from "@/components/layout/audience";
import { StatusPill } from "@/components/layout/status-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { heroCopy } from "@/content/profile";
import type { Audience } from "@/content/types";
import { cn } from "@/lib/cn";
import { QueryResult } from "./query-result";

const options: { id: Audience; label: string }[] = [
  { id: "hiring", label: "'hiring'" },
  { id: "building", label: "'building'" },
];

export function Hero() {
  const [audience, setAudience] = useAudience();
  const copy = heroCopy[audience];

  const swap = {
    initial: { opacity: 0, y: 10, filter: "blur(4px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: -6, filter: "blur(4px)" },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black,transparent_75%)]"
      />
      <Container className="grid gap-12 pb-16 pt-12 sm:pb-24 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
        <div>
          <StatusPill />

          {/* The query: visitors pick who they are, the page answers. */}
          <div
            role="radiogroup"
            aria-label="Who are you here for?"
            className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[13px] text-muted sm:text-sm"
          >
            <span className="text-data">SELECT</span>
            <span>*</span>
            <span className="text-data">FROM</span>
            <span className="text-fg">ishan</span>
            <span className="text-data">WHERE</span>
            <span>visitor =</span>
            <span className="inline-flex rounded-md border border-line bg-surface p-0.5">
              {options.map((option) => {
                const active = audience === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setAudience(option.id)}
                    className={cn(
                      "rounded px-2 py-1 transition-colors duration-150",
                      active ? "bg-accent text-accent-fg" : "text-accent hover:bg-accent-soft",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </span>
            <span>;</span>
          </div>

          <div className="mt-6 min-h-[16rem] sm:min-h-[15rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={audience} {...swap}>
                <h1
                  id="hero-title"
                  className="text-[clamp(2.4rem,6.2vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-fg"
                >
                  {copy.headline} <span className="text-accent">{copy.accentWord}</span>
                </h1>
                <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg">
                  {copy.lead}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {audience === "hiring" ? (
              <Button asChild size="lg">
                <a href={copy.primary.href} target="_blank" rel="noopener noreferrer">
                  <Download aria-hidden /> {copy.primary.label}
                </a>
              </Button>
            ) : (
              <Button asChild size="lg">
                <Link href={copy.primary.href}>
                  {copy.primary.label} <ArrowRight aria-hidden />
                </Link>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <Link href={copy.secondary.href}>{copy.secondary.label}</Link>
            </Button>
          </div>

          <p className="mt-6 font-mono text-[11px] text-subtle" aria-hidden>
            1 row returned in 0.03s<span className="caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-subtle" />
          </p>
        </div>

        <QueryResult audience={audience} />
      </Container>
    </section>
  );
}
