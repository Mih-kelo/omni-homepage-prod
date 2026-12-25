import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import { PRICING, PRICING_PAGE, SHOPIFY_APP_URL } from "./content";
import { CurrencySwitch } from "./CurrencySwitch";
import { Reveal } from "./motion";
import { Plans } from "./Plans";
import type { CurrencyState } from "./useCurrency";

interface PackPickerProps {
  currency: CurrencyState;
}

/** The three monthly subscription plans with a shared currency switch. */
export function PackPicker({ currency }: PackPickerProps) {
  const { code, setCode, format } = currency;
  const { estimatePrefix, estimateSuffix, agency, guarantee } = PRICING_PAGE;

  return (
    <section aria-label="Monthly plans" className="bg-white pt-8 pb-4 md:pt-12">
      <div className="shell">
        <Reveal delay={0.08} className="flex flex-col items-center">
          <CurrencySwitch value={code} onChange={setCode} layoutId="pricing-currency-pill" />
          <div aria-live="polite" className="mt-3 min-h-[22px] text-center">
            <AnimatePresence>
              {code !== "USD" && (
                <motion.p
                  className="text-[13px] leading-5 text-balance text-ink/78"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {estimatePrefix} {code}. {estimateSuffix}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-5">
          <Plans format={format} />
        </div>

        <Reveal className="mx-auto mt-7 flex max-w-[740px] flex-col items-center gap-2 text-center text-[14px] text-ink/78">
          <p className="font-medium text-ink">{PRICING.trialNote}</p>
          <p className="text-[13.5px] text-pretty">
            <Lock aria-hidden="true" className="mr-1.5 inline size-3.5 align-[-2px]" />
            {PRICING.smallPrint}
          </p>
          <p className="mt-3 text-[15px] text-balance text-ink">
            {agency.question}{" "}
            <a href={agency.href} className="font-semibold underline underline-offset-4">
              {agency.link}
            </a>
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 flex max-w-[1060px] items-center gap-x-8 gap-y-6 rounded-[24px] border border-ink/10 bg-mist p-6 max-lg:flex-col max-lg:items-start lg:px-9 lg:py-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white">
            <ShieldCheck aria-hidden="true" className="size-6" strokeWidth={1.8} />
          </span>
          <div>
            <h2 className="font-display text-[21px] leading-[1.2] font-bold tracking-[-0.025em]">
              {guarantee.title}
            </h2>
            <p className="mt-1.5 max-w-[640px] text-[15px] leading-[1.6] text-pretty text-ink/78">
              {guarantee.body}
            </p>
          </div>
          <a
            href={SHOPIFY_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink bg-white px-5 py-3 text-[14.5px] leading-[1.3] font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-white active:scale-[0.98] lg:ml-auto"
          >
            {guarantee.link}
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2.2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
