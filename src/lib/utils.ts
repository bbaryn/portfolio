import type { PointerEvent } from "react";

export { cn } from "cn";

// Feeds the cursor position to CSS (--x/--y) for the spotlight effects, without React re-renders.
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

/** Runs a DOM update inside a View Transition (cross-fade by default); instant where unsupported or with reduced motion. */
export function viewTransition(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return null;
  }
  return document.startViewTransition(update);
}
