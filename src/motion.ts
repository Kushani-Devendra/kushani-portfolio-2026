import { useSyncExternalStore } from "react";

// One switch for everything on the home page that moves by itself: the clips
// in the work section and the row of logos.
let paused = false;
const listeners = new Set<() => void>();

export function toggleMotion() {
  paused = !paused;
  listeners.forEach((listener) => listener());
}

export const useMotionPaused = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => paused,
  );
