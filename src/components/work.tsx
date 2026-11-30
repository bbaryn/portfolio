"use client";

import { Card, ExtLink, label, SectionHeading, TechList } from "@/components/fx";
import { useLang } from "@/components/providers";
import { caseStudies, ui } from "@/lib/content";

export function Work() {
  const { t } = useLang();

  return (
    <section id="work" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-28 sm:py-36">
      <SectionHeading index={2} eyebrow={t(ui.work.eyebrow)} title={t(ui.work.title)} text={t(ui.work.note)} />
      <div className="space-y-8">
        {caseStudies.map((c, i) => (
          // left: who, when, what and the numbers; right: problem, solution, responsibilities
          <Card key={c.title} beam={i === 0} className="grid gap-8 p-7 sm:p-10 md:grid-cols-[2fr_3fr] md:gap-0">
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

            <div className="space-y-6 text-sm leading-relaxed text-pretty md:border-l md:border-border/60 md:pl-12">
              <Block title={t(ui.work.problem)}>{t(c.problem)}</Block>
              <Block title={t(ui.work.solution)}>{t(c.solution)}</Block>
              <Block title={t(ui.work.responsibilities)}>
                <ul className="list-disc space-y-1 pl-4 marker:text-muted-foreground">
                  {c.responsibilities.map((r) => (
                    <li key={t(r)}>{t(r)}</li>
                  ))}
                </ul>
              </Block>
              <TechList tech={c.tech} className="pt-1" />
            </div>
          </Card>
        ))}
      </div>
    </section>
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
