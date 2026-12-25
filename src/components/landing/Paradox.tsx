import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import adNecklace from "@/assets/landing/ad-necklace.webp";
import { PARADOX, SAMPLE_LABEL } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { Headline, Reveal } from "./motion";

/** Side-by-side comparison of a store bestseller versus the best first product for new buyers. */
export function Paradox() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="bg-mist py-12 md:py-16 lg:py-24"
    >
      <div className="shell">
        <div className="mx-auto max-w-[740px] text-center">
          <Headline
            id="problem-title"
            lines={PARADOX.title}
            className="title text-[clamp(30px,4.2vw,54px)]"
          />
          <Reveal delay={0.06}>
            <p className="mt-4 text-[15.5px] leading-[1.55] text-pretty text-ink/80 md:text-[17px]">
              {PARADOX.body}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1040px] gap-5 md:mt-10 md:grid-cols-2 lg:gap-7">
          {/* Card 1: Your bestseller */}
          <motion.article
            id="paradox-card-01"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.5, ease: EASE_ENTER }}
            className="flex flex-col rounded-[24px] border border-ink/12 bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-ink/78">{PARADOX.bestseller.label}</p>
              <span className="rounded-full border border-ink/15 bg-mist px-3 py-1 text-[12px] font-semibold text-ink">
                {PARADOX.bestseller.status}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-ink/10 bg-mist p-4">
              <div
                aria-hidden="true"
                className="grid size-16 shrink-0 place-items-center rounded-xl border border-ink/10 bg-white sm:size-20"
              >
                <svg viewBox="0 0 64 64" className="size-11">
                  <ellipse
                    cx="32"
                    cy="37"
                    rx="18"
                    ry="17"
                    fill="none"
                    stroke="#080a12"
                    strokeWidth="6"
                  />
                  <rect x="22" y="13" width="20" height="10" rx="3" fill="#080a12" />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] text-ink">
                  {PARADOX.bestseller.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-ink/75">{PARADOX.bestseller.note}</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-ink/10 bg-mist p-4">
              <div className="flex items-baseline justify-between text-[12.5px] font-semibold">
                <span className="text-ink">{PARADOX.bestseller.primaryPct}% repeat buyers</span>
                <span className="text-ink/75">{PARADOX.bestseller.secondaryPct}% first time</span>
              </div>
              <div className="mt-2.5 flex h-3 overflow-hidden rounded-full bg-cloud">
                <span className="h-full bg-ink/35" style={{ width: "88%" }} />
                <span className="h-full bg-ink" style={{ width: "12%" }} />
              </div>
            </div>

            <dl className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
              {PARADOX.bestseller.rows.map(([key, value]) => (
                <div key={key} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                  <dt className="text-[13px] font-medium text-ink/72">{key}</dt>
                  <dd className="text-[14.5px] font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-2 flex items-start gap-2.5 border-t border-ink/12 pt-4 text-[14px] leading-[1.45] font-medium text-ink">
              <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.2} />
              <span>
                <strong>{PARADOX.bestseller.verdictBadge}</strong> {PARADOX.bestseller.verdict}
              </span>
            </p>

            <p className="mt-auto pt-4 text-[12px] leading-[1.4] text-ink/78">{SAMPLE_LABEL}</p>
          </motion.article>

          {/* Card 2: Best first product for new buyers */}
          <motion.article
            id="paradox-card-02"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.08 }}
            className="flex flex-col rounded-[24px] bg-ink p-6 text-white shadow-[0_18px_40px_rgb(8_10_18/0.18)] sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-white/85">{PARADOX.gateway.label}</p>
              <span className="rounded-full bg-orange px-3 py-1 text-[12px] font-bold text-ink">
                {PARADOX.gateway.status}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/8 p-3.5">
              <img
                src={adNecklace}
                alt="Close up of the Waterproof Daily Chain Necklace"
                width={128}
                height={128}
                loading="lazy"
                className="size-16 shrink-0 rounded-xl object-cover object-[50%_75%] ring-1 ring-white/15 sm:size-20"
              />
              <div className="min-w-0">
                <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] text-white">
                  {PARADOX.gateway.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-white/82">{PARADOX.gateway.note}</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-white/8 p-4">
              <div className="flex items-baseline justify-between text-[12.5px] font-semibold">
                <span className="text-orange">{PARADOX.gateway.primaryPct}% first time buyers</span>
                <span className="text-white/80">19% repeat buyers</span>
              </div>
              <div className="mt-2.5 flex h-3 overflow-hidden rounded-full bg-white/18">
                <span className="h-full bg-orange" style={{ width: "81%" }} />
              </div>
            </div>

            <dl className="mt-5 divide-y divide-white/14 border-t border-white/14">
              {PARADOX.gateway.rows.map(([key, value]) => (
                <div key={key} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                  <dt className="text-[13px] font-medium text-white/78">{key}</dt>
                  <dd className="text-[14.5px] font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-2 flex items-start gap-2.5 border-t border-white/16 pt-4 text-[14px] leading-[1.45] font-medium text-white">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-orange"
                strokeWidth={2.4}
              />
              <span>
                <strong>{PARADOX.gateway.verdictBadge}</strong> {PARADOX.gateway.verdict}
              </span>
            </p>

            <p className="mt-auto pt-4 text-[12px] leading-[1.4] text-white/85">{SAMPLE_LABEL}</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
