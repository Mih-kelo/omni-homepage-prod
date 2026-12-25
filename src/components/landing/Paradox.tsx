import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { PARADOX } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { Headline } from "./motion";

/** Trimmed side-by-side comparison: bestseller vs best first product in plain words only. */
export function Paradox() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="bg-mist py-12 md:py-16 lg:py-20"
    >
      <div className="shell">
        <div className="mx-auto max-w-[700px] text-center">
          <Headline
            id="problem-title"
            lines={PARADOX.title}
            className="title text-[clamp(30px,4vw,52px)]"
          />
        </div>

        <div className="mx-auto mt-8 grid max-w-[960px] gap-5 md:mt-10 md:grid-cols-2 lg:gap-6">
          {/* Card 1: Your bestseller */}
          <motion.article
            id="paradox-card-01"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.45, ease: EASE_ENTER }}
            className="flex flex-col rounded-[24px] border border-ink/12 bg-white p-6 sm:p-7"
          >
            <p className="text-[13px] font-semibold text-ink/72">{PARADOX.bestseller.label}</p>

            <h3 className="mt-5 font-display text-[24px] leading-[1.15] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">
              {PARADOX.bestseller.name}
            </h3>

            <div className="mt-5 rounded-2xl border border-ink/10 bg-mist p-4 sm:p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <p className="font-display text-[18px] leading-[1.2] font-bold tracking-[-0.02em] text-ink sm:text-[20px]">
                  {PARADOX.bestseller.primaryText}
                </p>
                <span className="text-[13px] font-semibold text-ink/65">
                  {PARADOX.bestseller.secondaryText}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-3.5 flex h-3 overflow-hidden rounded-full bg-cloud"
              >
                <span className="h-full w-[86%] bg-ink/35" />
                <span className="h-full w-[14%] bg-ink" />
              </div>
            </div>

            <p className="mt-5 flex items-center gap-2 text-[15px] font-semibold text-ink">
              <X aria-hidden="true" className="size-4 shrink-0 text-ink" strokeWidth={2.4} />
              {PARADOX.bestseller.verdict}
            </p>
          </motion.article>

          {/* Card 2: Best first product */}
          <motion.article
            id="paradox-card-02"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.06 }}
            className="flex flex-col rounded-[24px] bg-ink p-6 text-white shadow-[0_18px_40px_rgb(8_10_18/0.16)] sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-white/80">{PARADOX.gateway.label}</p>
              <span className="rounded-full bg-orange px-3 py-1 text-[12px] font-bold text-ink">
                {PARADOX.gateway.status}
              </span>
            </div>

            <h3 className="mt-5 font-display text-[24px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[26px]">
              {PARADOX.gateway.name}
            </h3>

            <div className="mt-5 rounded-2xl bg-white/8 p-4 sm:p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <p className="font-display text-[18px] leading-[1.2] font-bold tracking-[-0.02em] text-orange sm:text-[20px]">
                  {PARADOX.gateway.primaryText}
                </p>
                <span className="text-[13px] font-semibold text-white/75">
                  {PARADOX.gateway.secondaryText}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-3.5 flex h-3 overflow-hidden rounded-full bg-white/18"
              >
                <span className="h-full w-[82%] bg-orange" />
              </div>
            </div>

            <p className="mt-5 flex items-center gap-2 text-[15px] font-semibold text-white">
              <Check aria-hidden="true" className="size-4 shrink-0 text-orange" strokeWidth={2.5} />
              {PARADOX.gateway.verdict}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
