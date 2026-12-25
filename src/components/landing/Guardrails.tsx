import { motion } from "framer-motion";
import { AlertTriangle, PackageX, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GUARDRAILS, SAMPLE_LABEL } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { CountUp, Headline, Reveal } from "./motion";

const { title, body, cards, followUp } = GUARDRAILS;

const VARIANTS = [
  { size: "XS", qty: 24, low: false },
  { size: "S", qty: 3, low: true },
  { size: "M", qty: 2, low: true },
  { size: "L", qty: 19, low: false },
] as const;

/** Checks before recommending a product so ad budget is not wasted. */
export function Guardrails() {
  return (
    <section
      id="guardrails"
      aria-labelledby="guardrails-title"
      className="bg-white py-12 md:py-16 lg:py-24"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <Headline
            id="guardrails-title"
            lines={title}
            className="title text-[clamp(30px,3.7vw,52px)]"
          />
          <Reveal delay={0.06} className="max-w-[540px] wide:max-w-[380px]">
            <p className="text-[15.5px] leading-[1.55] text-pretty text-ink/80">{body}</p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-3">
          <GuardrailCard
            index={0}
            badge={cards[0].badge}
            title={cards[0].title}
            description={cards[0].description}
            icon={<RotateCcw aria-hidden="true" className="size-4" strokeWidth={2.2} />}
            className="border border-ink/10 bg-mist text-ink"
            badgeClassName="bg-white text-ink border border-ink/12"
            visual={<RepeatTrapVisual />}
          />

          <GuardrailCard
            index={1}
            badge={cards[1].badge}
            title={cards[1].title}
            description={cards[1].description}
            icon={<PackageX aria-hidden="true" className="size-4" strokeWidth={2.2} />}
            className="bg-ink text-white"
            badgeClassName="bg-white/15 text-white"
            descriptionClassName="text-white/84"
            visual={<StockDepthVisual />}
          />

          <GuardrailCard
            index={2}
            badge={cards[2].badge}
            title={cards[2].title}
            description={cards[2].description}
            icon={<AlertTriangle aria-hidden="true" className="size-4" strokeWidth={2.2} />}
            className="border border-ink/10 bg-mist text-ink"
            badgeClassName="bg-white text-ink border border-ink/12"
            visual={<ReturnThresholdVisual />}
          />
        </div>

        <motion.div
          className="mt-5 grid items-center gap-6 rounded-[24px] border border-ink/12 bg-mist p-6 text-ink lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-10 lg:py-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ONCE}
          transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.08 }}
        >
          <div className="max-w-[680px]">
            <p className="text-[13px] font-semibold text-ink/75">{followUp.label}</p>
            <h3 className="mt-2 font-display text-[clamp(24px,2.8vw,34px)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
              {followUp.title}
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.55] text-pretty text-ink/82">
              {followUp.body}
            </p>
          </div>
          <div className="rounded-2xl bg-ink px-6 py-5 text-white lg:min-w-[290px] lg:text-right">
            <CountUp
              to={followUp.stat.value}
              suffix={followUp.stat.suffix}
              delay={0.15}
              className="block font-display text-[clamp(48px,4.8vw,68px)] leading-[0.9] font-bold tracking-[-0.05em] text-orange"
            />
            <p className="mt-2 text-[13.5px] leading-[1.35] font-semibold text-white">
              {followUp.stat.label}
            </p>
            <p className="mt-2.5 border-t border-white/14 pt-2.5 text-[11.5px] leading-[1.35] text-white/85">
              {SAMPLE_LABEL}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface GuardrailCardProps {
  index: number;
  badge: string;
  title: string;
  description: string;
  icon: ReactNode;
  visual: ReactNode;
  className: string;
  badgeClassName: string;
  descriptionClassName?: string;
}

function GuardrailCard({
  index,
  badge,
  title,
  description,
  icon,
  visual,
  className,
  badgeClassName,
  descriptionClassName = "text-ink/80",
}: GuardrailCardProps) {
  return (
    <motion.article
      className={cn("flex flex-col rounded-[24px] p-6 lg:p-7", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={ONCE}
      transition={{ duration: 0.5, ease: EASE_ENTER, delay: index * 0.06 }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] leading-none font-semibold",
            badgeClassName,
          )}
        >
          {icon}
          {badge}
        </span>
      </div>

      <h3 className="mt-4 font-display text-[23px] leading-[1.15] font-bold tracking-[-0.025em]">
        {title}
      </h3>
      <p className={cn("mt-2.5 text-[14.5px] leading-[1.55] text-pretty", descriptionClassName)}>
        {description}
      </p>

      <div className="mt-auto pt-6">{visual}</div>
    </motion.article>
  );
}

function RepeatTrapVisual() {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-4">
      <div className="flex items-baseline justify-between text-[12px] font-semibold">
        <span className="text-ink/80">88% repeat buyers</span>
        <span className="text-ink">12% new</span>
      </div>
      <div className="mt-2.5 flex h-3.5 overflow-hidden rounded-full bg-cloud">
        <motion.span
          className="h-full bg-ink/35"
          initial={{ width: 0 }}
          whileInView={{ width: "88%" }}
          viewport={ONCE}
          transition={{ duration: 0.7, ease: EASE_ENTER, delay: 0.12 }}
        />
        <motion.span
          className="h-full bg-ink"
          initial={{ width: 0 }}
          whileInView={{ width: "12%" }}
          viewport={ONCE}
          transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.45 }}
        />
      </div>
      <p className="mt-2.5 text-[11.5px] leading-[1.35] text-ink/78">{SAMPLE_LABEL}</p>
    </div>
  );
}

function StockDepthVisual() {
  return (
    <div className="rounded-2xl bg-white/10 p-4">
      <div className="flex items-center justify-between text-[12px] font-medium text-white/85">
        <span>Stock by size</span>
        <span className="font-semibold text-orange">2 sizes low</span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {VARIANTS.map(({ size, qty, low }) => (
          <div
            key={size}
            className={cn(
              "rounded-xl px-2 py-2.5 text-center",
              low ? "bg-orange/18 ring-1 ring-orange" : "bg-white/10",
            )}
          >
            <p className="font-mono text-[11.5px] font-bold text-white">{size}</p>
            <p
              className={cn(
                "mt-0.5 text-[11px] leading-none",
                low ? "font-semibold text-orange" : "text-white/80",
              )}
            >
              {qty} left
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 border-t border-white/14 pt-2.5 text-[11.5px] leading-[1.35] text-white/85">
        {SAMPLE_LABEL}
      </p>
    </div>
  );
}

function ReturnThresholdVisual() {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-4">
      <div className="flex items-baseline justify-between text-[12px] font-semibold">
        <span className="text-ink">18% return rate</span>
        <span className="text-ink/75">15% limit</span>
      </div>
      <div className="relative mt-3 h-3.5 overflow-hidden rounded-full bg-cloud">
        <motion.span
          className="block h-full rounded-full bg-ink"
          initial={{ width: 0 }}
          whileInView={{ width: "72%" }}
          viewport={ONCE}
          transition={{ duration: 0.7, ease: EASE_ENTER, delay: 0.12 }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-[2.5px] bg-orange"
          style={{ left: "60%" }}
        />
      </div>
      <p className="mt-2.5 text-[11.5px] leading-[1.35] text-ink/78">{SAMPLE_LABEL}</p>
    </div>
  );
}
