"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  FileDown,
  FileText,
  Hammer,
  Home,
  Layers,
  Mail,
  Monitor,
  Moon,
  Sun,
  Terminal,
  UserSearch,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { profile, socials } from "@/content/profile";
import { caseStudies } from "@/content/projects";
import { copyEmail } from "@/lib/copy-email";
import { useAudience } from "./audience";

type CommandMenuContextValue = { open: () => void };

const CommandMenuContext = createContext<CommandMenuContextValue>({ open: () => {} });

export function useCommandMenu() {
  return useContext(CommandMenuContext);
}

const groupHeading =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-subtle";

const itemClass =
  "flex h-10 cursor-pointer select-none items-center gap-3 rounded-md px-3 text-sm text-muted data-[selected=true]:bg-surface data-[selected=true]:text-fg [&_svg]:size-4 [&_svg]:shrink-0";

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();
  const [, setAudience] = useAudience();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setIsOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = useCallback((action: () => void) => {
    setIsOpen(false);
    action();
  }, []);

  const value = useMemo(() => ({ open: () => setIsOpen(true) }), []);

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      <Command.Dialog
        open={isOpen}
        onOpenChange={setIsOpen}
        label="Command menu"
        overlayClassName="fixed inset-0 z-[70] bg-bg/70 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[12vh] z-[71] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-line bg-elevated shadow-soft"
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <span aria-hidden className="font-mono text-sm text-accent">
            &gt;
          </span>
          <Command.Input
            placeholder="Type a command or search"
            className="h-12 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-subtle"
          />
        </div>
        <Command.List className={`max-h-[min(60vh,420px)] overflow-y-auto p-2 ${groupHeading}`}>
          <Command.Empty className="px-3 py-8 text-center font-mono text-xs text-subtle">
            0 rows returned.
          </Command.Empty>

          <Command.Group heading="Go to">
            <Command.Item className={itemClass} onSelect={() => run(() => router.push("/"))}>
              <Home /> Home
            </Command.Item>
            <Command.Item className={itemClass} onSelect={() => run(() => router.push("/work"))}>
              <Layers /> All work
            </Command.Item>
            <Command.Item className={itemClass} onSelect={() => run(() => router.push("/#experience"))}>
              <Briefcase /> Experience
            </Command.Item>
            <Command.Item className={itemClass} onSelect={() => run(() => router.push("/resume"))}>
              <FileText /> Resume
            </Command.Item>
            <Command.Item className={itemClass} onSelect={() => run(() => router.push("/#contact"))}>
              <Mail /> Contact
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Case studies">
            {caseStudies.map((project) => (
              <Command.Item
                key={project.slug}
                className={itemClass}
                value={`case ${project.title}`}
                onSelect={() => run(() => router.push(`/work/${project.slug}`))}
              >
                <ArrowUpRight /> {project.title}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions">
            <Command.Item className={itemClass} onSelect={() => run(() => void copyEmail())}>
              <Copy /> Copy email address
            </Command.Item>
            <Command.Item
              className={itemClass}
              onSelect={() => run(() => window.open(profile.resumePdf, "_blank", "noopener"))}
            >
              <FileDown /> Download resume (PDF)
            </Command.Item>
            <Command.Item
              className={itemClass}
              value="view as recruiter hiring"
              onSelect={() => run(() => setAudience("hiring"))}
            >
              <UserSearch /> I am hiring
            </Command.Item>
            <Command.Item
              className={itemClass}
              value="view as client building project"
              onSelect={() => run(() => setAudience("building"))}
            >
              <Hammer /> I am building something
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Theme">
            <Command.Item className={itemClass} value="theme paper light" onSelect={() => run(() => setTheme("light"))}>
              <Sun /> Paper
            </Command.Item>
            <Command.Item className={itemClass} value="theme graphite dark" onSelect={() => run(() => setTheme("dark"))}>
              <Moon /> Graphite
            </Command.Item>
            <Command.Item className={itemClass} value="theme phosphor terminal green" onSelect={() => run(() => setTheme("phosphor"))}>
              <Terminal /> Phosphor
            </Command.Item>
            <Command.Item className={itemClass} value="theme system auto" onSelect={() => run(() => setTheme("system"))}>
              <Monitor /> Match my system
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Elsewhere">
            {socials
              .filter((s) => s.id !== "email")
              .map((social) => (
                <Command.Item
                  key={social.id}
                  className={itemClass}
                  value={`open ${social.label}`}
                  onSelect={() => run(() => window.open(social.href, "_blank", "noopener"))}
                >
                  <ArrowUpRight /> {social.label}
                  <span className="ml-auto font-mono text-[11px] text-subtle">{social.handle}</span>
                </Command.Item>
              ))}
          </Command.Group>
        </Command.List>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] text-subtle">
          <span>Enter to run</span>
          <span>Esc to close</span>
        </div>
      </Command.Dialog>
    </CommandMenuContext.Provider>
  );
}
