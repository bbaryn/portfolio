"use client";

import { Architecture } from "@/components/architecture";
import { Card, chip, label, SectionHeading } from "@/components/fx";
import { useLang } from "@/components/providers";
import { coreStack, ui } from "@/lib/content";

const o = ui.overview;

/** Overview: the architecture I usually own end to end, the core stack and current status. */
export function Overview() {
  const { t } = useLang();

  const status = [
    [o.availability, t(o.availabilityValue)],
    [o.location, t(ui.hero.location)],
    [o.experience, t(o.experienceValue)],
  ] as const;

  return (
    <section id="stack" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-17 sm:py-22">
      <SectionHeading eyebrow={t(o.eyebrow)} title={t(o.title)} />

      <Architecture />

      <div className="mt-6 grid gap-6 md:grid-cols-5">
        <Card className="p-7 md:col-span-3">
          <h3 className={label}>{t(o.stackTitle)}</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {coreStack.map((x) => (
              <li key={x} className={chip}>
                {x}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-7 md:col-span-2">
          <h3 className={label}>{t(o.statusTitle)}</h3>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            {status.map(([k, v], n) => (
              <div key={t(k)} className="contents">
                <dt className="text-muted-foreground">{t(k)}</dt>
                <dd className="flex items-center gap-2">
                  {n === 0 && <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </section>
  );
}
