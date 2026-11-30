"use client";

import { Card, label } from "@/components/fx";
import { useLang } from "@/components/providers";
import { architecture as a } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Database, MonitorSmartphone, Network, Workflow } from "lucide-react";
import { Fragment, useState } from "react";

const icons = [MonitorSmartphone, Network, Workflow, Database];

/** Request path from the client to the database. Hover, focus or tap a step to read what I care about there. */
export function Architecture() {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  return (
    <Card className="mt-6 p-7 sm:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className={label}>{t(a.title)}</h3>
        <p className="font-mono text-[11px] text-muted-foreground">{t(a.hint)}</p>
      </div>

      <div className="mt-8 flex flex-col items-stretch md:flex-row md:items-center">
        {a.nodes.map((n, i) => {
          const Icon = icons[i];
          const on = i === active;
          return (
            <Fragment key={i}>
              {i > 0 && <span aria-hidden className={cn("flow mx-auto h-8 w-px md:mx-0 md:h-px md:w-auto md:flex-1", on && "flow-on")} />}
              <button
                type="button"
                aria-pressed={on}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-200 md:shrink-0",
                  on ? "border-brand/50 bg-brand/10" : "border-border/60 bg-background/60 hover:border-border",
                )}
              >
                <Icon aria-hidden className={cn("size-4 shrink-0", on ? "text-brand-ink" : "text-muted-foreground")} />
                <span>
                  <span className="block text-sm font-semibold">{t(n.name)}</span>
                  <span className="block font-mono text-[11px] text-muted-foreground">{n.tech}</span>
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-8 border-t border-border/60 pt-5 text-sm text-pretty text-foreground/85">
        <span className="mr-3 font-mono text-xs text-brand-ink">{String(active + 1).padStart(2, "0")}</span>
        {t(a.nodes[active].note)}
      </p>
    </Card>
  );
}
