import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SHOPIFY_APP_URL, type Plan } from "./content";
import { EASE_ENTER } from "./easing";

interface PlanCardProps {
  plan: Plan;
  index: number;
  /** Monthly price formatted in the visitor's selected currency. */
  price: string;
}

/** Clean monthly subscription card with 7-day free trial CTA. */
export function PlanCard({ plan, index, price }: PlanCardProps) {
  const { name, audience, badge, features, cta, accent = false } = plan;

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[24px] p-6 transition-transform duration-200 ease-enter hover:-translate-y-0.5 lg:p-7",
        accent
          ? "bg-ink text-white shadow-[0_18px_40px_rgb(8_10_18/0.18)]"
          : "border border-ink/12 bg-mist text-ink",
      )}
    >
      <div className={cn("border-b pb-4", accent ? "border-white/16" : "border-ink/12")}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-[22px] leading-[1.2] font-bold tracking-[-0.025em]">
            {name}
          </h3>
          {badge && (
            <span className="rounded-full bg-orange px-3 py-1 text-[11.5px] leading-none font-bold text-ink">
              {badge}
            </span>
          )}
        </div>
        <p
          className={cn(
            "mt-1.5 text-[14px] leading-[1.4] md:min-h-[40px]",
            accent ? "text-white/82" : "text-ink/78",
          )}
        >
          {audience}
        </p>
      </div>

      <div className="mt-5 flex min-h-[60px] items-end gap-x-2">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={price}
            className={cn(
              "font-display leading-none font-bold tracking-[-0.045em]",
              price.length > 6 ? "text-[36px]" : "text-[52px]",
            )}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: EASE_ENTER, delay: index * 0.02 }}
          >
            {price}
          </motion.span>
        </AnimatePresence>
        <span
          className={cn(
            "pb-1.5 text-[14px] leading-none font-medium",
            accent ? "text-white/80" : "text-ink/75",
          )}
        >
          / month
        </span>
      </div>

      <ul className="mt-5 space-y-3 text-[14.5px] leading-[1.4]">
        {features.map((feature, i) => (
          <li key={feature} className="flex items-start gap-2.5 text-pretty">
            <Check
              aria-hidden="true"
              className={cn("mt-0.5 size-4 shrink-0", accent ? "text-orange" : "text-ink")}
              strokeWidth={2.4}
            />
            <span className={cn(i === 0 && "font-semibold")}>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <a
          href={SHOPIFY_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "block rounded-full py-3.5 text-center text-[15px] leading-[1.3] font-semibold transition-colors duration-200 active:scale-[0.98]",
            accent
              ? "bg-orange text-ink hover:bg-[#E05A00] hover:text-ink"
              : "border border-ink bg-white text-ink hover:bg-ink hover:text-white",
          )}
        >
          {cta}
        </a>
      </div>
    </article>
  );
}
