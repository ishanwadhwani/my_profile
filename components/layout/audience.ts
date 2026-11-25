"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Audience } from "@/content/types";

const KEY = "iw-audience";
const EVENT = "iw-audience-change";

function read(): Audience {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("for");
    if (fromUrl === "building" || fromUrl === "hiring") return fromUrl;
    const stored = window.localStorage.getItem(KEY);
    return stored === "building" ? "building" : "hiring";
  } catch {
    return "hiring";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Who the visitor is here for. Drives the hero copy and the order of featured work.
 * Can be preset with a link: /?for=building
 */
export function useAudience(): [Audience, (next: Audience) => void] {
  const audience = useSyncExternalStore(subscribe, read, () => "hiring" as const);

  const setAudience = useCallback((next: Audience) => {
    try {
      window.localStorage.setItem(KEY, next);
      const url = new URL(window.location.href);
      if (url.searchParams.has("for")) {
        url.searchParams.delete("for");
        window.history.replaceState(null, "", url);
      }
    } catch {
      // Storage can be blocked. The switch still works for this page view.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [audience, setAudience];
}
