import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { DRAFT_TRUTH_LINE, PRICING, PRICING_PAGE } from "./content";
import { CurrencySwitch } from "./CurrencySwitch";
import { Headline, Reveal } from "./motion";
import { Plans } from "./Plans";
import { useCurrency } from "./useCurrency";

export function Pricing() {
  const { code, setCode, format } = useCurrency();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-white py-12 md:py-16 lg:py-20"
    >
      <div className="shell">
        <div className="mx-auto max-w-[680px] text-center">
          <Headline
            id="pricing-title"
            lines={PRICING.title}
            className="title text-[clamp(30px,3.8vw,50px)] leading-[1.04]"
          />
          <Reveal delay={0.05}>
            <p className="mt-3.5 text-[15.5px] leading-[1.55] text-pretty text-ink/80 md:text-[17px]">
              {PRICING.subhead}
            </p>
            <p className="mt-2 text-[13.5px] font-semibold text-ink">{DRAFT_TRUTH_LINE}</p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-6 flex flex-col items-center">
          <CurrencySwitch value={code} onChange={setCode} layoutId="home-currency-pill" />
          <div aria-live="polite" className="mt-2.5 min-h-[22px] text-center">
            <AnimatePresence>
              {code !== "USD" && (
                <motion.p
                  className="text-[13px] leading-5 text-balance text-ink/78"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {PRICING_PAGE.estimatePrefix} {code}. {PRICING_PAGE.estimateSuffix}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-4">
          <Plans format={format} />
        </div>

        <Reveal className="mx-auto mt-7 flex max-w-[740px] flex-col items-center gap-2 text-center text-[14px] leading-[1.55] text-ink/78">
          <p className="font-medium text-ink">{PRICING.trialNote}</p>
          <p className="text-[13.5px] text-pretty">
            <Lock aria-hidden="true" className="mr-1.5 inline size-3.5 align-[-2px]" />
            {PRICING.smallPrint}
          </p>
          <Link
            to="/pricing"
            className="group mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink"
          >
            <span className="link-line">{PRICING.compare}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-[15px] transition-transform duration-200 ease-enter group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
