"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { CommandMenuProvider } from "./command-menu";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      themes={["light", "dark", "phosphor"]}
      value={{ light: "paper", dark: "graphite", phosphor: "phosphor" }}
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <CommandMenuProvider>{children}</CommandMenuProvider>
      </MotionConfig>
      <Toaster
        position="bottom-center"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              "flex items-center gap-3 rounded-md border border-line bg-elevated px-4 py-3 font-mono text-xs text-fg shadow-soft",
          },
        }}
      />
    </ThemeProvider>
  );
}
