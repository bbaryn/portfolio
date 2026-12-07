"use client";

import { Card, ExtLink, label, SectionHeading, TechList } from "@/components/fx";
import { useLang } from "@/components/providers";
import { beyondCode, experience, languages, ui } from "@/lib/content";

export function Experience() {
  const { t } = useLang();
  const e = ui.experience;

  return (
    <section id="experience" tabIndex={-1} className="outline-none mx-auto max-w-5xl overflow-x-clip px-4 py-28 sm:py-36">
      <SectionHeading index={3} eyebrow={t(e.eyebrow)} title={t(e.title)} text={t(e.note)} />

      {/* timeline: a line down the left with a dot per company; a brand line fills it as you scroll (.timeline-fill) */}
      <div className="timeline-scope relative ml-1">
        <div aria-hidden className="timeline-fill absolute top-0 left-0 z-10 h-full w-px origin-top bg-linear-to-b from-brand to-brand/0" />
        <ol className="border-l border-border">
          {experience.map((job) => (
            // left: period and company; right: the projects
            <li key={job.company} className="relative grid gap-6 pb-20 pl-8 last:pb-0 md:grid-cols-[2fr_3fr] md:gap-12">
              <span
                aria-hidden
                className="absolute top-1 -left-[5px] size-2.5 rounded-full bg-brand shadow-[0_0_0_4px_rgb(var(--brand)/0.18)]"
              />
              <div>
                <p className="font-mono text-xs text-muted-foreground">{t(job.period)}</p>
                <h3 className="mt-1 text-lg font-semibold">{job.company}</h3>
                <p className="text-sm text-muted-foreground">{t(job.type)}</p>
                <p className="mt-2 text-sm text-pretty text-muted-foreground">{t(job.note)}</p>
              </div>
              <ul className="flex flex-col gap-4">
                {job.projects.map((p) => (
                  <li key={p.name}>
                    {/* reveal-x: slides in from the right as it scrolls into view (the section clips it, so phones don't zoom out) */}
                    <Card className="reveal-x rounded-xl p-5">
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {t(p.period)} · {t(p.load)} · {t(p.industry)}
                      </p>
                      <p className="mt-1 font-medium">
                        {p.url ? <ExtLink href={p.url}>{p.name}</ExtLink> : p.name}
                        {p.client && <span className="text-brand-ink"> · {t(p.client)}</span>}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">{t(p.text)}</p>
                      <TechList tech={p.tech} className="mt-2" />
                    </Card>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-24 grid gap-6 md:grid-cols-2">
        <List title={t(e.languages)} items={languages.map(t)} />
        <List title={t(e.beyond)} items={beyondCode.map(t)} />
      </div>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="p-7">
      <h3 className={label}>{title}</h3>
      <ul className="mt-4 flex flex-col gap-2 text-sm">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </Card>
  );
}
