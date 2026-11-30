"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useLang } from "@/components/providers";
import { ThemeToggle } from "@/components/theme-toggle";
import { ui } from "@/lib/content";
import { cn } from "@/lib/utils";

const links = ["stack", "work", "experience", "contact"] as const;

export function Nav() {
  const { t, lang, setLang } = useLang();
  // Section picked in the phone menu: on close, focus moves there (WCAG 2.4.3) instead of back to the menu button.
  const picked = useRef<string | null>(null);
  const focusPicked = () => {
    const el = picked.current && document.getElementById(picked.current);
    picked.current = null;
    if (!el) return true; // closed without a pick (Esc, outside click): default, back to the button
    el.focus({ preventScroll: true }); // Lenis does the smooth scroll
    return false;
  };

  return (
    <header className="rise fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav className="glass mx-auto flex bg-background/75 max-w-5xl items-center justify-between rounded-full py-1.5 pr-1.5 pl-5">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          BB<span className="text-brand-ink">.</span>
        </a>
        <ul className="hidden gap-7 text-sm text-muted-foreground sm:flex">
          {links.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="transition-colors hover:text-foreground">
                {t(ui.nav[id])}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <div role="group" aria-label="Language" className="flex rounded-full border border-border p-0.5">
            {(["en", "pl"] as const).map((l) => (
              <Button
                key={l}
                variant="ghost"
                size="xs"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  "rounded-full px-2.5 font-mono uppercase",
                  lang === l
                    ? "bg-foreground text-background hover:bg-brand-ink hover:text-background hover:shadow-[0_0_16px_-4px_rgb(var(--brand)/0.7)]"
                    : "text-muted-foreground",
                )}
              >
                {l}
              </Button>
            ))}
          </div>

          <ThemeToggle />

          {/* modal={false}: a modal menu locks page scroll, which would fight the smooth scroll to the picked section */}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              aria-label={t(ui.menu)}
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "group relative rounded-full active:scale-90 data-popup-open:bg-muted sm:hidden",
              )}
            >
              {/* hamburger morphs into an X while the menu is open */}
              <Menu
                className={cn(
                  "transition-all duration-300 group-data-popup-open:rotate-90 group-data-popup-open:scale-0",
                  "group-data-popup-open:opacity-0",
                )}
              />
              <X
                className={cn(
                  "absolute -rotate-90 scale-0 opacity-0 transition-all duration-300 group-data-popup-open:rotate-0",
                  "group-data-popup-open:scale-100 group-data-popup-open:opacity-100",
                )}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={10}
              finalFocus={focusPicked}
              className="glass w-56 rounded-2xl bg-background/90 p-1.5 shadow-lg"
            >
              {links.map((id) => (
                <DropdownMenuItem
                  key={id}
                  render={(props) => (
                    <a {...props} href={`#${id}`}>
                      {props.children}
                    </a>
                  )}
                  onClick={() => (picked.current = id)}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-xl px-3 text-base transition-colors focus:bg-brand/10 focus:text-brand-ink",
                    "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink",
                  )}
                >
                  {t(ui.nav[id])}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}
