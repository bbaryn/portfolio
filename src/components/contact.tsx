"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { Card, Magnetic, SectionRule } from "@/components/fx";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/components/providers";
import { buttonVariants } from "@/components/ui/button";
import { profile, ui } from "@/lib/content";
import { cn } from "@/lib/utils";

// min-h-6: 24px tap target (WCAG 2.5.8) for the small footer links
const footerLink = "inline-flex min-h-6 w-fit items-center transition-colors duration-150 hover:text-foreground";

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
            <a
              href={`mailto:${profile.email}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full bg-foreground px-5 text-background transition-colors duration-150 hover:bg-foreground/85",
              )}
            >
              <Mail />
              {profile.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-5")}
            >
              LinkedIn
              <ArrowUpRight aria-hidden />
              <span className="sr-only">{t(ui.newTab)}</span>
            </a>
          </Magnetic>
        </div>
      </Card>

      <footer className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© {profile.name}</p>
        <a href={`mailto:${profile.email}`} className={footerLink}>
          {profile.email}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={footerLink}>
          LinkedIn<span className="sr-only"> {t(ui.newTab)}</span>
        </a>
        <LangSwitch className="w-fit sm:ml-auto" />
      </footer>
    </section>
  );
}
