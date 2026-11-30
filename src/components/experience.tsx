"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { ExtLink, GlowCard, Reveal, SectionHeading, TechTags } from "@/components/fx";
import { useLang } from "@/components/providers";
import { beyondCode, experience, languages, ui } from "@/lib/content";

export function Experience() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const e = ui.experience;

  return (
    <section id="experience" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-24">
      <SectionHeading eyebrow={t(e.eyebrow)} title={t(e.title)} text={t(e.note)} />

      <div ref={ref} className="relative ml-1">
        {/* timeline fills as you scroll */}
        <motion.div
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-0 left-0 z-10 h-full w-px origin-top bg-linear-to-b from-brand via-brand-2 to-brand/0"
        />
        <ol className="border-l border-border">
          {experience.map((job) => (
            <li key={job.company} className="relative pb-14 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-1.25 size-2.5 rounded-full bg-brand shadow-[0_0_0_4px_rgb(var(--brand)/0.18)]" />
              <Reveal>
                <p className="font-mono text-xs text-muted-foreground">{t(job.period)}</p>
                <h3 className="mt-1 text-lg font-semibold">
                  {job.company} <span className="text-sm font-normal text-muted-foreground">· {t(job.type)}</span>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(job.note)}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {job.projects.map((p) => (
                    <li key={p.name}>
                      <GlowCard className="flex h-full flex-col rounded-xl p-4">
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {t(p.period)} · {t(p.load)} · {t(p.industry)}
                        </p>
                        <p className="mt-1.5 text-sm font-medium">
                          {p.url ? <ExtLink href={p.url}>{p.name}</ExtLink> : p.name}
                          {p.client && <span className="text-brand-ink"> · {t(p.client)}</span>}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">{t(p.text)}</p>
                        <TechTags tech={p.tech} className="mt-auto pt-3" />
                      </GlowCard>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20 grid gap-4 md:grid-cols-2">
        <Reveal>
          <GlowCard className="h-full p-6">
            <h3 className="font-medium">{t(e.languages)}</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {languages.map((l) => (
                <li key={t(l)}>{t(l)}</li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
        <Reveal>
          <GlowCard className="h-full p-6">
            <h3 className="font-medium">{t(e.beyond)}</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {beyondCode.map((b) => (
                <li key={t(b)}>{t(b)}</li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
