"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore, type MouseEvent } from "react";
import { useLang } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { ui } from "@/lib/content";
import { viewTransition } from "@/lib/utils";

// The .dark class on <html> is the source of truth (set before paint by the script in layout.tsx).
const root = () => document.documentElement;
const subscribe = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => o.disconnect();
};
const isDark = () => root().classList.contains("dark");
const saved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export function ThemeToggle() {
  const { t } = useLang();
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  // no saved choice yet: keep following the OS, also when it flips mid-visit (e.g. auto dark mode at sunset)
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => !saved() && viewTransition(() => root().classList.toggle("dark", e.matches));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {}
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root().classList.add("theme-vt");
    const vt = viewTransition(() => root().classList.toggle("dark", !dark));
    if (!vt) return root().classList.remove("theme-vt");
    // the new theme grows as a circle from the button until it covers the farthest corner
    vt.ready.then(() => {
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root().animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    vt.finished.finally(() => root().classList.remove("theme-vt"));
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
