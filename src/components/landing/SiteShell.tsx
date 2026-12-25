import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

/** Everything that stays put while pages change. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[70] -translate-y-24 opacity-0 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white focus:translate-y-0 focus:opacity-100"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="text-ink">
        {children}
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
