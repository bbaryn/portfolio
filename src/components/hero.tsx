"use client";

import { ArrowDown, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { Magnetic } from "@/components/fx";
import { useLang } from "@/components/providers";
import { Social } from "@/components/social";
import { buttonVariants } from "@/components/ui/button";
import { profile, ui } from "@/lib/content";
import { cn, trackPointer } from "@/lib/utils";

// Stagger index for the CSS entrance animations (`stagger` utility in globals.css); CSS, not JS, so they run before hydration.
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { t } = useLang();

  return (
    <section id="top" onPointerMove={trackPointer} className="relative isolate flex min-h-svh flex-col justify-center overflow-x-clip">
      {/* backdrop: dotted grid, one soft brand glow and a light that follows the cursor; fades in once */}
      <div aria-hidden className="absolute inset-0 -z-10 animate-bg-in overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-[10%] h-[420px] w-[min(720px,110vw)] rounded-full bg-brand/20 blur-[110px]" />
        <div className="hero-spot absolute inset-0" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 pt-32 pb-24">
        <p
          className={cn(
            "animate-enter stagger inline-flex items-center gap-2 rounded-full border border-border bg-background/70",
            "px-3 py-1 text-xs text-muted-foreground",
          )}
          style={step(0)}
        >
          {/* availability dot with a slow ping; static for reduced motion */}
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-success opacity-60 motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-success" />
          </span>
          {t(ui.overview.availabilityValue)} · {t(ui.hero.location)}
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tighter sm:text-7xl md:text-8xl">
          {/* each word rises out of its own overflow-hidden line */}
          {profile.name.split(" ").map((word) => (
            <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span className="animate-word stagger inline-block origin-bottom-left" style={step(1)}>
                {word}
              </span>
            </span>
          ))}
          {/* role sits inside the h1 so the main heading carries the searched-for keywords */}
          <span
            className="animate-enter stagger mt-4 block text-xl font-medium tracking-tight text-balance text-brand-ink sm:text-2xl"
            style={step(2)}
          >
            {ui.hero.role} | {ui.hero.focus}
          </span>
        </h1>

        {/* enter-soft fades from 0.01, not 0: this is the LCP element and a fade-in from 0 pushed LCP back ~0.7 s on mobile */}
        <p
          className="animate-enter-soft stagger mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
          style={step(3)}
        >
          {t(ui.hero.summary)}
        </p>

        <div className="animate-enter stagger mt-10 flex flex-wrap gap-3" style={step(4)}>
          <Magnetic>
            <a
              href="#work"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-11 rounded-full bg-foreground px-6 text-background shadow-[0_10px_30px_-12px_rgb(var(--brand)/0.6)]",
                "transition-colors duration-150 hover:bg-foreground/85",
              )}
            >
              {t(ui.hero.ctaWork)}
              <ArrowDown data-icon="inline-end" className="transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full bg-background/70 px-6")}
            >
              <Mail data-icon="inline-start" />
              {t(ui.hero.ctaContact)}
            </a>
          </Magnetic>
        </div>

        <Social className="animate-enter stagger mt-8 -ml-2.5" style={step(5)} />
      </div>
    </section>
  );
}
