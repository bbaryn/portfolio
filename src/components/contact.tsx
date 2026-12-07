"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, Magnetic, SectionRule } from "@/components/fx";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/components/providers";
import { Social } from "@/components/social";
import { buttonVariants } from "@/components/ui/button";
import { profile, ui } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" tabIndex={-1} className="outline-none mx-auto max-w-5xl px-4 pt-28 pb-10 sm:pt-36">
      <SectionRule index={4} eyebrow={t(ui.nav.contact)} />
      <Card beam className="px-6 py-14 text-center sm:px-12 sm:py-16">
        {/* soft brand light from the top edge */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(60%_70%_at_50%_0%,rgb(var(--brand)/0.14),transparent)]"
        />
        <h2 className="relative mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(ui.contact.title)}</h2>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <CopyEmail />
          </Magnetic>
          <Magnetic>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group h-11 rounded-full px-5")}
            >
              LinkedIn
              <ArrowUpRight
                data-icon="inline-end"
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">{t(ui.newTab)}</span>
            </a>
          </Magnetic>
        </div>
      </Card>

      <footer className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© {profile.name}</p>
        <Social className="-my-2 -ml-3 sm:ml-0 [&_svg]:size-4" />
        <LangSwitch className="w-fit sm:ml-auto" />
      </footer>
    </section>
  );
}

/** One click copies the address and says so for 2 s; if the clipboard is blocked, falls back to mailto. */
function CopyEmail() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  // inside a promise, so a missing clipboard API (plain http) also lands in the mailto fallback instead of throwing
  const copy = () =>
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(profile.email))
      .then(
        () => setCopied(true),
        () => (location.href = `mailto:${profile.email}`),
      );

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${t(ui.contact.copy)}: ${profile.email}`}
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-11 rounded-full bg-foreground px-5 text-background transition-colors duration-150 hover:bg-foreground/85",
      )}
    >
      <Icon data-icon="inline-start" className={cn(copied && "text-success")} />
      {/* both labels share one cell, so the button keeps the email's width and does not jump */}
      <span className="grid">
        <span className={cn("col-start-1 row-start-1 transition-opacity duration-150", copied && "opacity-0")}>{profile.email}</span>
        <span aria-hidden className={cn("col-start-1 row-start-1 transition-opacity duration-150", !copied && "opacity-0")}>
          {t(ui.contact.copied)}
        </span>
      </span>
      <span aria-live="polite" className="sr-only">
        {copied && t(ui.contact.copied)}
      </span>
    </button>
  );
}
