"use client";

import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, PointerEvent, ReactNode } from "react";
import { useLang } from "@/components/providers";
import { ui } from "@/lib/content";
import { cn, trackPointer } from "@/lib/utils";

/** Active state of the pill toggles (language): inverted, turns brand blue on hover.
 *  The dark: hover classes override the ghost button's own `dark:hover:bg-muted/50`, which otherwise
 *  wins in dark mode and leaves dark text on a dark pill. */
export const activePill = cn(
  "bg-foreground text-background hover:bg-brand-ink hover:text-background",
  "dark:hover:bg-brand-ink dark:hover:text-background",
);

/** Small uppercase label above a block of text. */
export const label = "font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase";

/** Link to an outside site: new tab, arrow icon, and a screen-reader hint that it opens a new tab. */
export function ExtLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const { t } = useLang();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/link underline-offset-4 transition-colors duration-150 hover:text-brand-ink hover:underline", className)}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className={cn(
          "ml-0.5 inline size-[0.9em] align-[-0.1em] text-brand-ink transition-transform duration-150",
          "group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5",
        )}
      />
      <span className="sr-only"> {t(ui.newTab)}</span>
    </a>
  );
}

/** Surface for a block of content: lights up around the cursor (spotlight) and fades up as it scrolls in (reveal).
 *  A light travels around the border on hover; `beam` keeps it on (featured cards). */
export function Card({ className, beam, children, ...props }: ComponentProps<"div"> & { beam?: boolean }) {
  return (
    <div
      onPointerMove={trackPointer}
      className={cn(
        "spotlight reveal relative rounded-2xl border border-border bg-card/70",
        beam && "beam-on",
        "transition-colors duration-200 hover:border-brand/30",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="border-beam" />
      {children}
    </div>
  );
}

/** Pulls its child slightly towards the cursor (mouse only). Writes CSS vars, so no re-renders; the springy follow
 *  is a CSS transition on `translate` (ease-spring in globals.css). Reduced motion: no movement. */
export function Magnetic({ children }: { children: ReactNode }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.3}px`);
    e.currentTarget.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
  };
  const reset = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--mx", "0px");
    e.currentTarget.style.setProperty("--my", "0px");
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn(
        "inline-block [--mx:0px] [--my:0px] translate-x-(--mx) translate-y-(--my)",
        "transition-[translate] duration-500 ease-spring motion-reduce:translate-none",
      )}
    >
      {children}
    </div>
  );
}

/** Pill for a single technology. */
export const chip = "inline-flex items-center rounded-full border border-border bg-background/60 px-3 py-1 text-sm";

/** Technologies as a plain dot-separated line. */
export function TechList({ tech, className }: { tech: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground", className)}>
      {tech.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

/** Swiss-grid section marker: a full-width hairline with the section number and name in mono. */
export function SectionRule({ index, eyebrow }: { index: number; eyebrow: string }) {
  return (
    <p className="mb-10 flex items-baseline gap-4 border-t border-border/60 pt-5 font-mono text-xs tracking-[0.2em] uppercase">
      <span className="text-brand-ink">{String(index).padStart(2, "0")}</span>
      <span className="text-muted-foreground">{eyebrow}</span>
    </p>
  );
}

export function SectionHeading({ index, eyebrow, title, text }: { index: number; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-16">
      <SectionRule index={index} eyebrow={eyebrow} />
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 max-w-3xl text-sm text-muted-foreground">{text}</p>}
    </div>
  );
}
