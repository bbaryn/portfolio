"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { useLang } from "@/components/providers";
import { ui } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Phone-only floating button that appears once the hero is scrolled past; #top is smooth-scrolled by Lenis. */
export function BackToTop() {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top"
          aria-label={t(ui.backToTop)}
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: "spring", stiffness: 400, damping: 26 }}
          className={cn(
            "glass group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid size-12 place-items-center",
            "rounded-full bg-background/85 text-foreground shadow-[0_10px_30px_-10px_rgb(var(--brand)/0.6)] sm:hidden",
          )}
        >
          <ArrowUp className="size-5 text-brand-ink transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
