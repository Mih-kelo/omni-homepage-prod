import { motion } from "framer-motion";
import { PRICING, type Plan } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { PlanCard } from "./PlanCard";

const PLANS: readonly Plan[] = PRICING.plans;

interface PlansProps {
  format: (usd: number) => string;
}

/** Three monthly subscription plans: Launch, Growth (Most popular), and Scale. */
export function Plans({ format }: PlansProps) {
  return (
    <ul className="mx-auto grid max-w-[1060px] grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
      {PLANS.map((plan, i) => (
        <motion.li
          key={plan.slug}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ONCE}
          transition={{ duration: 0.45, ease: EASE_ENTER, delay: i * 0.05 }}
        >
          <PlanCard plan={plan} index={i} price={format(plan.usdMonthly)} />
        </motion.li>
      ))}
    </ul>
  );
}
