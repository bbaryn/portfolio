"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Lang, T } from "@/lib/content";
import { viewTransition } from "@/lib/utils";

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const reduce = useReducedMotion();

  // shortcut: language is a client-side toggle (no /pl route), so search engines index EN only; move to next-intl routing if PL SEO matters.
  // The inline script in layout.tsx already picked the language (saved choice, else the browser's) and set <html lang>.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the server renders English; switch after hydration
    setLangState(document.documentElement.lang === "pl" ? "pl" : "en");
  }, []);

  // Copy now matches <html lang>: show the page the inline script held back (.lang-pending), which starts the entrance animations.
  useEffect(() => {
    if (document.documentElement.lang === lang) document.documentElement.classList.remove("lang-pending");
  }, [lang]);

  // only an explicit pick is saved; until then the browser language decides (see the effect above)
  const setLang = (l: Lang) => {
    // flushSync: the transition snapshots the DOM right after this callback, so React must render now
    viewTransition(() => {
      document.documentElement.lang = l;
      flushSync(() => setLangState(l));
    });
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangCtx value={{ lang, setLang }}>
      <MotionConfig reducedMotion="user">
        {!reduce && <ReactLenis root options={{ anchors: true, lerp: 0.1 }} />}
        {children}
      </MotionConfig>
    </LangCtx>
  );
}

export function useLang() {
  const { lang, setLang } = useContext(LangCtx);
  return { lang, setLang, t: (s: T) => (typeof s === "string" ? s : s[lang]) };
}
