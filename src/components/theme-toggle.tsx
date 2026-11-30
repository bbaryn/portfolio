"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useLang } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { ui } from "@/lib/content";
import { viewTransition } from "@/lib/utils";

const noop = () => () => {};

export function ThemeToggle() {
  const { t } = useLang();
  const { resolvedTheme, setTheme } = useTheme();
  // the theme is unknown in the static HTML; report the pressed state only after hydration, so markup matches
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root.classList.add("theme-vt");
    // flushSync: next-themes applies the class in an effect; the transition snapshots the DOM right after this callback
    const vt = viewTransition(() => flushSync(() => setTheme(dark ? "light" : "dark")));
    if (!vt) return root.classList.remove("theme-vt");
    // the new theme grows as a circle from the button until it covers the farthest corner
    vt.ready.then(
      () => {
        const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      },
      () => {},
    ); // skipped (e.g. a second click mid-animation): nothing to animate
    vt.finished.finally(() => root.classList.remove("theme-vt"));
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t(ui.darkMode)}
      aria-pressed={dark}
      onClick={toggle}
      className="relative rounded-full active:scale-90"
    >
      {/* icons swap via the dark: variant, so they are right from first paint, before hydration */}
      <Moon className="transition-all duration-300 dark:rotate-90 dark:scale-0 dark:opacity-0" />
      <Sun className="absolute -rotate-90 scale-0 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" />
    </Button>
  );
}
