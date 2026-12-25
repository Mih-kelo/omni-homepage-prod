import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import candleLit from "@/assets/landing/hero/candle-lit.webp";
import coffeeLit from "@/assets/landing/hero/coffee-lit.webp";
import jacketLit from "@/assets/landing/hero/jacket-lit.webp";
import necklaceLit from "@/assets/landing/hero/necklace-lit.webp";
import serumLit from "@/assets/landing/hero/serum-lit.webp";
import { cn } from "@/lib/utils";
import { HERO } from "../content";
import { EASE_ENTER } from "../easing";
import { ScanCta } from "../ScanCta";

const SAMPLE_STORES = [
  {
    id: "jewelry",
    category: "Jewelry",
    name: "Waterproof Daily Chain Necklace",
    image: necklaceLit,
    w: 218,
    h: 289,
    alt: "Waterproof Daily Chain Necklace on the winning podium",
    sizeClass: "h-[168px] sm:h-[212px]",
  },
  {
    id: "apparel",
    category: "Apparel",
    name: "Relaxed Denim Jacket",
    image: jacketLit,
    w: 265,
    h: 350,
    alt: "Relaxed Denim Jacket on the winning podium",
    sizeClass: "h-[174px] sm:h-[218px]",
  },
  {
    id: "skincare",
    category: "Skincare",
    name: "Barrier Repair Hydration Serum",
    image: serumLit,
    w: 132,
    h: 345,
    alt: "Barrier Repair Hydration Serum on the winning podium",
    sizeClass: "h-[178px] sm:h-[224px]",
  },
  {
    id: "coffee",
    category: "Coffee",
    name: "Single-Origin Sampler",
    image: coffeeLit,
    w: 201,
    h: 301,
    alt: "Single-Origin Sampler on the winning podium",
    sizeClass: "h-[168px] sm:h-[212px]",
  },
  {
    id: "home",
    category: "Home",
    name: "Fig & Cedar Travel Candle",
    image: candleLit,
    w: 238,
    h: 218,
    alt: "Fig & Cedar Travel Candle on the winning podium",
    sizeClass: "h-[142px] sm:h-[178px]",
  },
] as const;

/** Focused hero: headline, body, primary CTA, quiet trust line, and solo spotlight podium card. */
export function Hero() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion() ?? false;
  const current = SAMPLE_STORES[selected];

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="bg-white pt-22 pb-10 md:pt-25 md:pb-14 lg:pt-26 lg:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden opacity-0"
      >
        {SAMPLE_STORES.map((store) => (
          <img key={store.id} src={store.image} alt="" decoding="sync" loading="eager" />
        ))}
      </div>

      <div className="shell">
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <p className="text-[13.5px] leading-none font-medium tracking-[0.01em] text-ink/72">
            {HERO.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-4 font-display text-[clamp(36px,5.6vw,72px)] leading-[1.01] font-bold tracking-[-0.04em]"
          >
            <span className="block text-ink md:whitespace-nowrap">{HERO.titleLine1}</span>
            <span className="block text-[#525665] md:whitespace-nowrap">{HERO.titleLine2}</span>
          </h1>

          <p className="mt-4 max-w-[650px] text-[16px] leading-[1.52] text-pretty text-ink/80 md:text-[18px]">
            {HERO.body}
          </p>

          <div className="mt-6 w-full max-w-[360px] sm:w-auto sm:max-w-none">
            <ScanCta
              label={HERO.ctaPrimary}
              className="w-full justify-center px-8 text-[16px] sm:w-auto"
            />
          </div>

          <p className="mt-3.5 text-[13.5px] leading-[1.5] text-ink/72">{HERO.note}</p>
        </div>

        {/* Tight spotlight card: solo winner on one centered podium, black bar flush edge-to-edge */}
        <div className="mx-auto mt-7 max-w-[650px] overflow-hidden rounded-[26px] border border-ink/12 bg-white shadow-[0_22px_56px_rgb(8_10_18/0.08)] md:mt-9">
          <div className="flex justify-center border-b border-ink/10 bg-mist/60 px-3 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Sample store categories"
              className="grid w-full max-w-[460px] grid-cols-5 gap-1 rounded-full bg-cloud/90 p-1"
            >
              {SAMPLE_STORES.map((store, i) => {
                const active = i === selected;
                return (
                  <button
                    key={store.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(i)}
                    className={cn(
                      "min-h-[36px] rounded-full px-1 text-center text-[12px] font-semibold whitespace-nowrap transition-colors duration-200 sm:px-3 sm:text-[13px]",
                      active ? "bg-ink text-white" : "text-ink/76 hover:text-ink",
                    )}
                  >
                    {store.category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden px-4 pt-6 sm:px-8 sm:pt-8">
            <div
              aria-hidden="true"
              className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[300px]"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_ENTER }}
                className="relative flex flex-col items-center"
              >
                <div className="flex h-[182px] items-end justify-center sm:h-[228px]">
                  <img
                    src={current.image}
                    alt={current.alt}
                    width={current.w}
                    height={current.h}
                    decoding="async"
                    fetchPriority={selected === 0 ? "high" : undefined}
                    className={cn(
                      "w-auto object-contain drop-shadow-[0_14px_24px_rgb(8_10_18/0.16)]",
                      current.sizeClass,
                    )}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-10 w-[196px] rounded-t-2xl bg-orange sm:h-11 sm:w-[244px]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative flex flex-col gap-1 bg-ink px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-4.5">
            <p className="font-display text-[19px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[22px]">
              {current.name}
            </p>
            <p className="text-[13.5px] text-white/80">{HERO.winnerSubtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
