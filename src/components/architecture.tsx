"use client";

import { Card, label } from "@/components/fx";
import { useLang } from "@/components/providers";
import { architecture as a } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Cloud, Database, MonitorSmartphone, Network, Workflow } from "lucide-react";
import { Fragment, useState } from "react";

const icons = [MonitorSmartphone, Network, Workflow, Database];
const all = [...a.nodes, a.cloud];
const cloud = a.nodes.length;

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

      {/* everything runs in the cloud: it is the region around the path, labelled below it.
          Pointing anywhere in the region outside a step picks the cloud. */}
      <div
        onPointerMove={(e) => {
          if (!(e.target as Element).closest("button")) setActive(cloud);
        }}
        className={cn(
          "mt-8 rounded-2xl border p-3 transition-colors duration-200 sm:p-4",
          active === cloud ? "border-brand/50 bg-brand/5" : "border-border/60",
        )}
      >
        <div className="flex flex-col items-stretch md:flex-row">
          {a.nodes.map((_, i) => {
            const Icon = icons[i];
            const on = i === active;
            return (
              <Fragment key={i}>
                {i > 0 && (
                  <span
                    aria-hidden
                    className={cn("flow mx-auto h-8 w-px md:mx-0 md:h-px md:w-6 md:shrink-0 md:self-center", on && "flow-on")}
                  />
                )}
                <Node i={i} on={on} onPick={setActive} icon={Icon} className="md:min-w-0 md:flex-1" />
              </Fragment>
            );
          })}
        </div>
        <Node i={cloud} on={active === cloud} onPick={setActive} icon={Cloud} className="mx-auto mt-4 w-fit" />
      </div>

      <p aria-live="polite" className="mt-8 border-t border-border/60 pt-5 text-sm text-pretty text-foreground/85">
        <span className="mr-3 font-mono text-xs text-brand-ink">{String(active + 1).padStart(2, "0")}</span>
        {t(all[active].note)}
      </p>
    </Card>
  );
}

type NodeProps = { i: number; on: boolean; onPick: (i: number) => void; icon: typeof Cloud; className?: string };

function Node({ i, on, onPick, icon: Icon, className }: NodeProps) {
  const { t } = useLang();
  const n = all[i];
  return (
    <button
      type="button"
      aria-pressed={on}
      onPointerEnter={() => onPick(i)}
      onFocus={() => onPick(i)}
      onClick={() => onPick(i)}
      className={cn(
        "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-200",
        on ? "border-brand/50 bg-brand/10" : "border-border/60 bg-background/60 hover:border-border",
        className,
      )}
    >
      <Icon aria-hidden className={cn("size-4 shrink-0", on ? "text-brand-ink" : "text-muted-foreground")} />
      <span>
        <span className="block text-sm font-semibold">{t(n.name)}</span>
        <span className="block font-mono text-[11px] text-muted-foreground">{n.tech}</span>
      </span>
    </button>
  );
}
