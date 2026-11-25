"use client";

import { Monitor, Moon, Sun, Terminal } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";
import { useMounted } from "./use-mounted";

export const themeOptions = [
  { id: "light", label: "Paper", icon: Sun },
  { id: "dark", label: "Graphite", icon: Moon },
  { id: "phosphor", label: "Phosphor", icon: Terminal },
  { id: "system", label: "System", icon: Monitor },
] as const;

type ThemeSwitcherProps = {
  className?: string;
  /** Show text labels next to icons (used in the mobile menu). */
  withLabels?: boolean;
};

export function ThemeSwitcher({ className, withLabels = false }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5",
        withLabels && "w-full justify-between rounded-lg p-1",
        className,
      )}
    >
      {themeOptions.map(({ id, label, icon: Icon }) => {
        const active = mounted && theme === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(id)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-full text-muted transition-colors duration-150 hover:text-fg",
              withLabels ? "h-9 flex-1 rounded-md text-xs" : "size-7",
              active && "bg-elevated text-fg shadow-soft",
            )}
          >
            <Icon aria-hidden className="size-3.5" />
            {withLabels ? <span>{label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
