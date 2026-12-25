import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PLAN_SHARED_FEATURES, PRICING, type Plan } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { PlanCard } from "./PlanCard";

const PLANS: readonly Plan[] = PRICING.plans;

/** Three monthly USD subscription plans plus one shared feature strip so cards stay unpadded. */
export function Plans() {
  return (
    <div className="mx-auto max-w-[1060px]">
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
        {PLANS.map((plan, i) => (
          <motion.li
            key={plan.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.45, ease: EASE_ENTER, delay: i * 0.05 }}
          >
            <PlanCard plan={plan} index={i} price={`$${plan.usdMonthly}`} />
          </motion.li>
        ))}
      </ul>

      <div className="mt-5 rounded-[20px] border border-ink/10 bg-mist/70 px-5 py-4 sm:px-6">
        <p className="text-center text-[12.5px] font-semibold text-ink/72">
          {PRICING.includedLabel}
        </p>
        <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-ink">
          {PLAN_SHARED_FEATURES.map((feature) => (
            <li key={feature} className="inline-flex items-center gap-1.5">
              <Check aria-hidden="true" className="size-3.5 shrink-0 text-ink" strokeWidth={2.5} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
