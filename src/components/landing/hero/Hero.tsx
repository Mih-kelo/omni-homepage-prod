import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { useState } from "react";
import candleLit from "@/assets/landing/hero/candle-lit.webp";
import coffeeLit from "@/assets/landing/hero/coffee-lit.webp";
import hatWhite from "@/assets/landing/hero/hat-white.webp";
import headphonesWhite from "@/assets/landing/hero/headphones-white.webp";
import jacketLit from "@/assets/landing/hero/jacket-lit.webp";
import lipstickWhite from "@/assets/landing/hero/lipstick-white.webp";
import necklaceLit from "@/assets/landing/hero/necklace-lit.webp";
import plantWhite from "@/assets/landing/hero/plant-white.webp";
import serumLit from "@/assets/landing/hero/serum-lit.webp";
import sweaterWhite from "@/assets/landing/hero/sweater-white.webp";
import teeWhite from "@/assets/landing/hero/tee-white.webp";
import treatsWhite from "@/assets/landing/hero/treats-white.webp";
import { cn } from "@/lib/utils";
import { HERO, SAMPLE_LABEL, SHOPIFY_REVIEWS_URL } from "../content";
import { EASE_ENTER } from "../easing";
import { ScanCta } from "../ScanCta";
import { SectionLink } from "../SectionLink";

const SAMPLE_STORES = [
  {
    id: "apparel",
    category: "Apparel",
    name: "Relaxed Denim Jacket",
    share: "72% first time buyers",
    repeat: "31% reorder in 60 days",
    budget: "$34 / day starting budget",
    image: jacketLit,
    w: 265,
    h: 350,
    alt: "Relaxed Denim Jacket on the winning podium",
    leftProp: { src: sweaterWhite, alt: "Runner up knit sweater", w: 244, h: 350 },
    rightProp: { src: teeWhite, alt: "Third ranked cotton tee", w: 252, h: 350 },
  },
  {
    id: "jewelry",
    category: "Jewelry",
    name: "Waterproof Daily Chain Necklace",
    share: "81% first time buyers",
    repeat: "34% reorder in 60 days",
    budget: "$28 / day starting budget",
    image: necklaceLit,
    w: 218,
    h: 289,
    alt: "Waterproof Daily Chain Necklace on the winning podium",
    leftProp: { src: hatWhite, alt: "Runner up accessory", w: 296, h: 277 },
    rightProp: { src: lipstickWhite, alt: "Third ranked gift item", w: 204, h: 296 },
  },
  {
    id: "skincare",
    category: "Skincare",
    name: "Barrier Repair Hydration Serum",
    share: "74% first time buyers",
    repeat: "38% reorder in 60 days",
    budget: "$30 / day starting budget",
    image: serumLit,
    w: 132,
    h: 345,
    alt: "Barrier Repair Hydration Serum on the winning podium",
    leftProp: { src: lipstickWhite, alt: "Runner up balm", w: 204, h: 296 },
    rightProp: { src: plantWhite, alt: "Third ranked botanical item", w: 184, h: 276 },
  },
  {
    id: "coffee",
    category: "Coffee",
    name: "Single-Origin Sampler",
    share: "77% first time buyers",
    repeat: "42% reorder in 60 days",
    budget: "$24 / day starting budget",
    image: coffeeLit,
    w: 201,
    h: 301,
    alt: "Single-Origin Sampler on the winning podium",
    leftProp: { src: treatsWhite, alt: "Runner up pantry bag", w: 213, h: 301 },
    rightProp: { src: plantWhite, alt: "Third ranked bundle item", w: 184, h: 276 },
  },
  {
    id: "home",
    category: "Home",
    name: "Fig & Cedar Travel Candle",
    share: "79% first time buyers",
    repeat: "29% reorder in 60 days",
    budget: "$22 / day starting budget",
    image: candleLit,
    w: 238,
    h: 218,
    alt: "Fig & Cedar Travel Candle on the winning podium",
    leftProp: { src: plantWhite, alt: "Runner up desk plant", w: 184, h: 276 },
    rightProp: { src: headphonesWhite, alt: "Third ranked studio piece", w: 299, h: 310 },
  },
] as const;

export function Hero() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion() ?? false;
  const current = SAMPLE_STORES[selected];

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="bg-white pt-22 pb-12 md:pt-24 md:pb-16 lg:pt-26 lg:pb-20"
    >
      <div className="shell">
        {/* Centered disciplined hero stack */}
        <div className="mx-auto flex max-w-[940px] flex-col items-center text-center">
          {/* 1. Single eligibility pill */}
          <p className="inline-flex items-center rounded-full border border-ink/14 bg-mist px-3.5 py-1.5 text-[13px] leading-none font-medium text-ink">
            {HERO.eligibilityPill}
          </p>

          {/* 2. Huge tight two-tone headline, two lines, same size and weight */}
          <h1
            id="hero-title"
            className="mt-5 font-display text-[clamp(36px,5.5vw,70px)] leading-[1.01] font-bold tracking-[-0.04em]"
          >
            <span className="block text-ink md:whitespace-nowrap">{HERO.titleLine1}</span>
            <span className="block text-[#6C707E] md:whitespace-nowrap">{HERO.titleLine2}</span>
          </h1>

          {/* 3. Concise subhead: max 2 lines desktop, 3 lines mobile */}
          <p className="mt-4 max-w-[610px] text-[16px] leading-[1.5] text-pretty text-ink/80 md:text-[18px]">
            {HERO.body}
          </p>

          {/* 4. One dominant pill CTA, full width on mobile */}
          <div className="mt-6 w-full max-w-[360px] sm:w-auto sm:max-w-none">
            <ScanCta
              label={HERO.ctaPrimary}
              className="w-full justify-center px-8 text-[16px] sm:w-auto"
            />
          </div>

          {/* 5. One quiet trust line under the CTA */}
          <p className="mt-3.5 text-[13.5px] leading-[1.5] text-ink/75">
            {HERO.trustPrefix}
            <a
              href={SHOPIFY_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
            >
              {HERO.trustReviewLink}
            </a>
            .
          </p>

          {/* 6. Small text link under trust line */}
          <SectionLink
            hash="how-it-works"
            className="link-line mt-2 inline-block text-[13.5px] font-medium text-ink/72 transition-colors hover:text-ink"
          >
            {HERO.howLink}
          </SectionLink>
        </div>

        {/* 7. Preview card starting above the fold and overlapping the fold line */}
        <div className="mx-auto mt-7 max-w-[960px] overflow-hidden rounded-[26px] border border-ink/12 bg-white shadow-[0_22px_56px_rgb(8_10_18/0.08)] md:mt-8">
          {/* Card header + single-row category tabs */}
          <div className="flex flex-col gap-3 border-b border-ink/10 bg-mist/60 px-4 py-3.5 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <p className="font-display text-[15px] font-bold text-ink">{HERO.cardHeader}</p>
              <p className="text-[12.5px] leading-[1.35] text-ink/78">{SAMPLE_LABEL}</p>
            </div>

            <div
              role="tablist"
              aria-label="Sample store categories"
              className="grid grid-cols-5 gap-1 rounded-full bg-cloud/90 p-1 md:flex md:shrink-0 md:items-center"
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
                      "min-h-[38px] rounded-full px-1.5 text-center text-[12px] font-semibold whitespace-nowrap transition-colors duration-200 sm:px-3.5 sm:text-[13px]",
                      active ? "bg-ink text-white" : "text-ink/78 hover:text-ink",
                    )}
                  >
                    {store.category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Podium stage with soft orange spotlight wash behind the winning product */}
          <div className="relative overflow-hidden px-4 pt-6 pb-6 sm:px-7 sm:pt-7 sm:pb-7">
            <div
              aria-hidden="true"
              className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[310px]"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_ENTER }}
                className="relative"
              >
                {/* Podium trio: winning product stands tallest in the center */}
                <div className="mx-auto grid max-w-[660px] grid-cols-[1fr_1.45fr_1fr] items-end gap-3 pt-2 sm:gap-5">
                  {/* Runner-up left podium */}
                  <div className="flex flex-col items-center">
                    <img
                      src={current.leftProp.src}
                      alt={current.leftProp.alt}
                      width={current.leftProp.w}
                      height={current.leftProp.h}
                      decoding="async"
                      className="h-[92px] w-auto object-contain opacity-65 sm:h-[130px]"
                    />
                    <div className="mt-2 h-5 w-full rounded-t-xl border-x border-t border-ink/10 bg-mist sm:h-7" />
                  </div>

                  {/* Winning product tallest podium (orange reserved for winner) */}
                  <div className="flex flex-col items-center">
                    <img
                      src={current.image}
                      alt={current.alt}
                      width={current.w}
                      height={current.h}
                      decoding="async"
                      fetchPriority={selected === 0 ? "high" : undefined}
                      className="h-[156px] w-auto object-contain drop-shadow-[0_14px_24px_rgb(8_10_18/0.16)] sm:h-[214px]"
                    />
                    <div className="mt-2 flex h-11 w-full items-center justify-center rounded-t-2xl bg-orange px-3 sm:h-12">
                      <span className="font-display text-[13px] font-bold tracking-[-0.01em] text-ink sm:text-[14px]">
                        #1 Pick
                      </span>
                    </div>
                  </div>

                  {/* Third ranked right podium */}
                  <div className="flex flex-col items-center">
                    <img
                      src={current.rightProp.src}
                      alt={current.rightProp.alt}
                      width={current.rightProp.w}
                      height={current.rightProp.h}
                      decoding="async"
                      className="h-[84px] w-auto object-contain opacity-60 sm:h-[118px]"
                    />
                    <div className="mt-2 h-3.5 w-full rounded-t-xl border-x border-t border-ink/10 bg-mist sm:h-5" />
                  </div>
                </div>

                {/* Ranked result details panel */}
                <div className="rounded-2xl bg-ink p-5 text-white sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h2 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] sm:text-[26px]">
                      {current.name}
                    </h2>
                    <p className="text-[14px] font-medium text-white/85">{HERO.winnerSubtitle}</p>
                  </div>

                  {/* One stat row only */}
                  <div className="mt-4 grid grid-cols-1 gap-2 border-y border-white/14 py-3.5 text-[14px] font-semibold sm:grid-cols-3 sm:gap-4">
                    <p className="text-orange">{current.share}</p>
                    <p className="text-white">{current.repeat}</p>
                    <p className="text-white">{current.budget}</p>
                  </div>

                  {/* Two plain checks */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-white/90">
                    {HERO.checks.map((check) => (
                      <span key={check} className="inline-flex items-center gap-2">
                        <Check
                          aria-hidden="true"
                          className="size-4 shrink-0 text-white"
                          strokeWidth={2.4}
                        />
                        {check}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quiet lock line below the fold, reconciled with /privacy */}
        <p className="mx-auto mt-6 max-w-[760px] text-center text-[13px] leading-[1.6] text-ink/76">
          <Lock aria-hidden="true" className="mr-1.5 inline size-3.5 align-[-2px] text-ink/70" />
          {HERO.privacyLine}{" "}
          <Link
            to="/privacy"
            className="font-semibold text-ink underline decoration-ink/35 underline-offset-4 hover:decoration-ink"
          >
            {HERO.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
