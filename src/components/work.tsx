"use client";

import { ExtLink, GlowCard, Reveal, SectionHeading, TechTags } from "@/components/fx";
import { useLang } from "@/components/providers";
import { caseStudies, ui } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Work() {
  const { t } = useLang();

  return (
    <section id="work" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-24">
      <SectionHeading eyebrow={t(ui.work.eyebrow)} title={t(ui.work.title)} text={t(ui.work.note)} />
      <div className="grid gap-4 md:grid-cols-2">
        {caseStudies.map((c, i) => {
          const featured = i === 0;
          return (
            <Reveal key={c.title} className={cn(featured && "md:col-span-2")}>
              <GlowCard beam={featured} className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-sm text-brand-ink">{t(c.client)}</p>
                  <p className="font-mono text-xs text-muted-foreground">{t(c.period)}</p>
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  {c.url ? <ExtLink href={c.url}>{c.title}</ExtLink> : c.title}
                </h3>

                {c.metrics.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                    {c.metrics.map((m) => (
                      <div key={m.value}>
                        <p className="text-gradient font-mono text-3xl font-semibold tracking-tight sm:text-4xl">{m.value}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{t(m.label)}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className={cn("mt-6 grid gap-5", featured && "md:grid-cols-2")}>
                  <Block label={t(ui.work.problem)} text={t(c.problem)} />
                  <Block label={t(ui.work.solution)} text={t(c.solution)} />
                </div>

                <div className="mt-5">
                  <p className="mb-1.5 font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                    {t(ui.work.responsibilities)}
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-foreground/85 marker:text-brand">
                    {c.responsibilities.map((r) => (
                      <li key={t(r)}>{t(r)}</li>
                    ))}
                  </ul>
                </div>

                <TechTags tech={c.tech} className="mt-auto pt-6" />
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">{label}</p>
      <p className="text-sm leading-relaxed text-pretty text-foreground/85">{text}</p>
    </div>
  );
}
