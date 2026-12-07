"use client";

import { useLang } from "@/components/providers";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Lang } from "@/lib/content";
import { cn } from "@/lib/utils";

/** EN/PL toggle; used in the nav and the footer. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <ToggleGroup
      aria-label="Language"
      variant="pill"
      size="xs"
      spacing={0.5}
      value={[lang]}
      // single choice: clicking the pressed item reports [] and is ignored
      onValueChange={([l]) => l && setLang(l as Lang)}
      className={cn("rounded-full border border-border p-0.5", className)}
    >
      {(["en", "pl"] as const).map((l) => (
        <ToggleGroupItem key={l} value={l} className="uppercase">
          {l}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
