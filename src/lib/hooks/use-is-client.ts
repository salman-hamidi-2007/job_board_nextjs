"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => undefined;
}

/** True only after mount — keeps SSR and hydration markup identical. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
