"use client";

import { Architecture } from "@/components/architecture";
import { Card, chip, label, SectionHeading } from "@/components/fx";
import { useLang } from "@/components/providers";
import { coreStack, ui } from "@/lib/content";
import { Database, Layers, Server } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";

const o = ui.overview;
const icons = [Server, Layers, Database];

const tick = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};

/** Overview: three areas of work, the core stack and current status. Plain typography, no mockups. */
export function Overview() {
  const { t, lang } = useLang();
  const fmt = useMemo(
    () => new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Warsaw" }),
    [lang],
  );
  // real time in Gliwice; "--:--" in the static HTML, filled in after hydration
  const time = useSyncExternalStore(
    tick,
    () => fmt.format(Date.now()),
    () => "--:--",
  );

  const status = [
    [o.availability, t(o.availabilityValue)],
    [o.location, t(ui.hero.location)],
    [o.experience, t(o.experienceValue)],
  ] as const;

  return (
    <section id="stack" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 py-28 sm:py-36">
      <SectionHeading index={1} eyebrow={t(o.eyebrow)} title={t(o.title)} />

      <div className="grid gap-6 md:grid-cols-3">
        {o.areas.map((a, k) => {
          const Icon = icons[k];
          return (
            <Card key={k} className="p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand-ink">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{k + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{t(a.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">{t(a.text)}</p>
            </Card>
          );
        })}
      </div>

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
                  {n === 0 && <span aria-hidden className="size-2 shrink-0 rounded-full bg-emerald-500" />}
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
