"use client";

import { ArrowDown, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { Magnetic } from "@/components/fx";
import { useLang } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { profile, ui } from "@/lib/content";
import { cn, trackPointer } from "@/lib/utils";

// Stagger index for the CSS entrance animations (`stagger` utility in globals.css); CSS, not JS, so they run before hydration.
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="top"
      onPointerMove={trackPointer}
      className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden px-4 pt-28 pb-16"
    >
      <div aria-hidden className="absolute inset-0 -z-10 animate-bg-in">
        <div className="bg-grid absolute inset-0" />
        <div
          className={cn(
            "absolute -top-48 left-1/2 h-[480px] w-[min(760px,120vw)] -translate-x-1/2 animate-[glow_8s_ease-in-out_infinite]",
            "rounded-full bg-brand/30 blur-[120px]",
          )}
        />
        <div className="absolute top-24 -left-24 size-80 animate-[float_14s_ease-in-out_infinite] rounded-full bg-brand-2/30 blur-[100px]" />
        <div className="absolute top-48 -right-24 size-80 animate-[float_18s_ease-in-out_infinite_reverse] rounded-full bg-brand/25 blur-[100px]" />
        <div className="hero-spot absolute inset-0" />
      </div>

      <div className="mx-auto w-full max-w-5xl">
        <span
          className="animate-enter stagger glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground"
          style={step(0)}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {t(ui.hero.badge)}
        </span>

        <h1 className="mt-6 text-5xl font-semibold tracking-tighter sm:text-7xl md:text-8xl">
          {profile.name.split(" ").map((word) => (
            <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span
                className={cn(
                  "animate-word stagger inline-block origin-bottom-left",
                  "bg-linear-to-b from-zinc-950 to-zinc-600 bg-clip-text text-transparent dark:from-white dark:to-zinc-400",
                )}
                style={step(1)}
              >
                {word}
              </span>
            </span>
          ))}
          {/* role sits inside the h1 so the main heading carries the searched-for keywords */}
          <span
            className="animate-enter stagger text-gradient mt-3 block text-xl font-medium tracking-tight text-balance sm:text-3xl"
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

        <div className="animate-enter stagger mt-10 flex flex-wrap gap-4" style={step(4)}>
          <Magnetic>
            <a
              href="#work"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-11 rounded-full bg-foreground px-6 text-background shadow-[0_10px_40px_-10px_rgb(var(--brand)/0.6)]",
                "hover:bg-foreground/85 hover:shadow-[0_14px_50px_-8px_rgb(var(--brand)/0.7)]",
              )}
            >
              {t(ui.hero.ctaWork)}
              <ArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "glass h-11 rounded-full px-6")}>
              <Mail />
              {t(ui.hero.ctaContact)}
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
