"use client";

import { activePill } from "@/components/fx";
import { useLang } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** EN/PL toggle; used in the nav and the footer. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={cn("flex rounded-full border border-border p-0.5", className)}>
      {(["en", "pl"] as const).map((l) => (
        <Button
          key={l}
          variant="ghost"
          size="xs"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn("rounded-full px-2.5 font-mono uppercase", lang === l ? activePill : "text-muted-foreground")}
        >
          {l}
        </Button>
      ))}
    </div>
  );
}
