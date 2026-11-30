"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { screens } from "./phone-screens";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(reducedMotion);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Mobile card: phone mockup that auto-cycles through the concept app screens. */
export function Phone() {
  const [i, setI] = useState(0);
  const reduce = useSyncExternalStore(
    subscribe,
    () => matchMedia(reducedMotion).matches,
    () => false,
  );

  useEffect(() => {
    if (reduce) return; // no auto-advancing content for reduced-motion users; dots still work
    const id = setTimeout(() => setI((v) => (v + 1) % screens.length), 3200);
    return () => clearTimeout(id);
  }, [i, reduce]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <div
        className={cn(
          "relative aspect-[9/19] w-[200px] rounded-[2.4rem] border border-white/15",
          "bg-zinc-950 p-2 shadow-[0_30px_80px_-20px_rgb(var(--brand)/0.5)]",
        )}
      >
        <div className="absolute top-3.5 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <div className="relative h-full overflow-hidden rounded-[1.9rem] bg-linear-to-b from-zinc-900 to-zinc-950 text-white">
          {/* all screens stacked: the active one slides in from the right, the previous one leaves to the left */}
          {screens.map((s, k) => (
            <div
              key={s.name}
              aria-hidden={k !== i}
              className={cn(
                "absolute inset-0 transition-[opacity,translate,visibility] duration-500 ease-spring",
                k === i ? "visible translate-x-0 opacity-100" : "invisible opacity-0",
                k !== i && (k === (i - 1 + screens.length) % screens.length ? "-translate-x-6" : "translate-x-6"),
              )}
            >
              {s.node}
            </div>
          ))}
        </div>
      </div>
      <div className="flex">
        {screens.map((s, k) => (
          // 24px tap target (WCAG 2.5.8) around a small visual dot
          <button
            key={s.name}
            aria-label={s.name}
            aria-pressed={k === i}
            onClick={() => setI(k)}
            className="group grid h-6 min-w-6 place-items-center"
          >
            <span
              className={cn("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-brand" : "w-1.5 bg-zinc-300 group-hover:bg-zinc-400")}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
