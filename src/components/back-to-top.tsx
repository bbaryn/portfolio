"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLang } from "@/components/providers";
import { ui } from "@/lib/content";
import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  addEventListener("scroll", cb, { passive: true });
  return () => removeEventListener("scroll", cb);
};

/** Phone-only floating button that appears once the hero is scrolled past; #top scrolls smoothly via CSS scroll-behavior. */
export function BackToTop() {
  const { t } = useLang();
  // boolean snapshot: React re-renders only when it flips, not on every scroll event
  const show = useSyncExternalStore(
    subscribe,
    () => scrollY > 600,
    () => false,
  );

  return (
    <a
      href="#top"
      aria-label={t(ui.backToTop)}
      data-show={show}
      className={cn(
        "glass group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid size-12 place-items-center",
        "rounded-full bg-background/85 text-foreground shadow-md sm:hidden",
        // hidden = invisible too, so it can't be focused or tapped; visibility is in the transition so it stays visible while fading out
        "invisible translate-y-2 opacity-0 transition-[opacity,translate,visibility] duration-200 ease-out",
        "data-[show=true]:visible data-[show=true]:translate-y-0 data-[show=true]:opacity-100",
        "active:scale-90",
      )}
    >
      <ArrowUp className="size-5 text-brand-ink transition-transform duration-150 group-hover:-translate-y-0.5" />
    </a>
  );
}
