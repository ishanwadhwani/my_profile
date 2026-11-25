"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True only after hydration. Use for UI that depends on browser-only state. */
export function useMounted(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}
