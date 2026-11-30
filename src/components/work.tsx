"use client";

import { activePill, Card, ExtLink, label, SectionHeading, TechList } from "@/components/fx";
import { useLang } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { caseStudies, ui } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Work() {
  const { t } = useLang();

  return (
    <section id="work" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-28 sm:py-36">
      <SectionHeading index={2} eyebrow={t(ui.work.eyebrow)} title={t(ui.work.title)} text={t(ui.work.note)} />
      <div className="space-y-8">
        {caseStudies.map((c, i) => (
          <CaseStudy key={c.title} c={c} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}

/** Left: who, when, what and the numbers. Right: a Business / Under the hood toggle. */
function CaseStudy({ c, featured }: { c: (typeof caseStudies)[number]; featured: boolean }) {
  const { t } = useLang();
  const [view, setView] = useState(0);

  // both views share one grid cell, so the card keeps the taller one's height and nothing jumps on switch;
  // the hidden one is inert (no focus, hidden from screen readers) but stays in the HTML for search engines
  const panels = [
    <>
      <Block title={t(ui.work.problem)}>{t(c.problem)}</Block>
      <Block title={t(ui.work.solution)}>{t(c.solution)}</Block>
    </>,
    <>
      <Block title={t(ui.work.responsibilities)}>
        <ul className="list-disc space-y-1 pl-4 marker:text-muted-foreground">
          {c.responsibilities.map((r) => (
            <li key={t(r)}>{t(r)}</li>
          ))}
        </ul>
      </Block>
      <Block title={ui.work.stack}>
        <TechList tech={c.tech} className="pt-0.5" />
      </Block>
    </>,
  ];

  return (
    <Card beam={featured} className="grid gap-8 p-7 sm:p-10 md:grid-cols-[2fr_3fr] md:gap-0">
      <div className="md:pr-12">
        <p className="text-sm text-brand-ink">{t(c.client)}</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">{t(c.period)}</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
          {c.url ? <ExtLink href={c.url}>{c.title}</ExtLink> : c.title}
        </h3>
        {c.metrics.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-border/60 pt-6">
            {c.metrics.map((m) => (
              <div key={m.value} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-muted-foreground">{t(m.label)}</dt>
                <dd className="font-mono text-4xl font-semibold tracking-tight text-brand-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="text-sm leading-relaxed text-pretty md:border-l md:border-border/60 md:pl-12">
        <div role="group" aria-label={t(ui.work.view)} className="flex w-fit rounded-full border border-border p-0.5">
          {ui.work.views.map((v, k) => (
            <Button
              key={k}
              variant="ghost"
              size="xs"
              aria-pressed={view === k}
              onClick={() => setView(k)}
              className={cn("rounded-full px-3 font-mono text-[11px]", view === k ? activePill : "text-muted-foreground")}
            >
              {t(v)}
            </Button>
          ))}
        </div>

        <div className="mt-6 grid">
          {panels.map((panel, k) => (
            <div
              key={k}
              inert={view !== k}
              className={cn(
                "col-start-1 row-start-1 space-y-6 transition-[opacity,translate] duration-200 ease-out",
                view === k ? "opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              {panel}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className={label}>{title}</h4>
      <div className="mt-1.5 text-foreground/85">{children}</div>
    </div>
  );
}
