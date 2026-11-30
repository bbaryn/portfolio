"use client";

import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, PointerEvent, ReactNode } from "react";
import { useLang } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { ui } from "@/lib/content";
import { cn, trackPointer } from "@/lib/utils";

/** Active state of the pill toggles (language, stack filter): inverted, turns brand blue on hover.
 *  The dark: hover classes override the ghost button's own `dark:hover:bg-muted/50`, which otherwise
 *  wins in dark mode and leaves dark text on a dark pill. */
export const activePill = cn(
  "bg-foreground text-background hover:bg-brand-ink hover:text-background hover:shadow-[0_0_16px_-4px_rgb(var(--brand)/0.7)]",
  "dark:hover:bg-brand-ink dark:hover:text-background",
);

/** Link to an outside site: new tab, arrow icon, and a screen-reader hint that it opens a new tab. */
export function ExtLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const { t } = useLang();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/link underline-offset-4 hover:text-brand-ink hover:underline", className)}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className={cn(
          "ml-0.5 inline size-[0.9em] align-[-0.1em] text-brand-ink transition-transform",
          "group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5",
        )}
      />
      <span className="sr-only"> {t(ui.newTab)}</span>
    </a>
  );
}

/** Small monospace technology tags. */
export function TechTags({ tech, className }: { tech: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {tech.map((x) => (
        <li key={x}>
          <Badge variant="outline" className="border-border bg-card/70 font-mono text-[11px] font-normal text-muted-foreground">
            {x}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

/** Glass card whose border and surface light up under the cursor. `beam` adds a rotating border light. */
export function GlowCard({ className, children, beam, ...props }: ComponentProps<"div"> & { beam?: boolean }) {
  return (
    <div onPointerMove={trackPointer} className={cn("glass spotlight relative rounded-2xl", className)} {...props}>
      {beam && <span aria-hidden className="border-beam" />}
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

/** Fades content in as it scrolls into view. Pure CSS scroll-driven animation (.reveal in globals.css): no JS, runs off the main thread. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-ink">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-sm text-muted-foreground">{text}</p>}
    </Reveal>
  );
}
