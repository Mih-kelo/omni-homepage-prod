import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SAMPLE_LABEL, STEPS } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { MetaLaunchCard } from "./MetaLaunchCard";
import { Headline, Reveal } from "./motion";

const { install, scan, launch } = STEPS;

/** Three plain steps: your orders in, an ad brief out. */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="bg-white py-12 md:py-16 lg:py-24"
    >
      <div className="shell">
        <div className="mx-auto max-w-[680px] text-center">
          <Headline
            id="how-title"
            lines={STEPS.title}
            className="title text-[clamp(30px,3.8vw,52px)] leading-[1.04]"
          />
          <Reveal delay={0.06}>
            <p className="mt-3 text-[17px] leading-[1.5] text-ink/78 md:text-[19px]">
              {STEPS.subtitle}
            </p>
          </Reveal>
        </div>

        <ol className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          <Step
            {...install}
            index={0}
            className="border border-ink/10 bg-mist text-ink"
            bodyClassName="text-ink/80"
          >
            <div className="rounded-2xl border border-ink/10 bg-white p-4">
              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/80">
                <Lock aria-hidden="true" className="size-3.5 text-ink" />
                What we read from Shopify
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {install.pills.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-mist px-2.5 py-1.5 text-[12.5px] font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Step>

          <Step {...scan} index={1} className="bg-ink text-white" bodyClassName="text-white/82">
            <OrderScan />
          </Step>

          <Step
            {...launch}
            index={2}
            className="border border-ink/12 bg-mist text-ink"
            bodyClassName="text-ink/82"
          >
            <MetaLaunchCard />
          </Step>
        </ol>
      </div>
    </section>
  );
}

interface StepProps {
  n: string;
  title: string;
  body: string;
  index: number;
  className: string;
  bodyClassName: string;
  children: ReactNode;
}

function Step({ n, title, body, index, className, bodyClassName, children }: StepProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={ONCE}
      transition={{ duration: 0.5, ease: EASE_ENTER, delay: index * 0.08 }}
      className={cn("flex flex-col rounded-[24px] p-6 lg:p-7", className)}
    >
      <span className="font-mono text-xs font-semibold opacity-75">Step {n}</span>
      <h3 className="mt-2 font-display text-[22px] leading-[1.15] font-bold tracking-[-0.025em] text-balance">
        {title}
      </h3>
      <p className={cn("mt-3 text-[15px] leading-[1.55] text-pretty", bodyClassName)}>{body}</p>
      <div className="mt-auto pt-6">{children}</div>
    </motion.li>
  );
}

/** Share of first-time buyers per product. */
function OrderScan() {
  return (
    <div className="rounded-2xl bg-white/10 px-4 pt-4 pb-3.5">
      <p className="text-[12.5px] font-semibold text-white/90">{scan.chart}</p>
      <ul className="mt-2.5 text-[13px]">
        {scan.bars.map(({ name, value, lead }, i) => (
          <li
            key={name}
            className={cn(
              "grid grid-cols-[136px_minmax(0,1fr)_34px] items-center gap-3 py-[4px]",
              !lead && "text-white/82",
            )}
          >
            <span className={cn("truncate", lead && "font-semibold")}>{name}</span>
            <span className="h-2.5 rounded-full bg-white/20">
              <span
                className="block h-full overflow-clip rounded-full"
                style={{ width: `${value}%` }}
              >
                <motion.span
                  className={cn("block h-full rounded-full", lead ? "bg-orange" : "bg-white/60")}
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  viewport={ONCE}
                  transition={{ duration: 0.7, ease: EASE_ENTER, delay: 0.12 + i * 0.08 }}
                />
              </span>
            </span>
            <span className={cn("text-right font-mono text-xs", lead && "font-semibold")}>
              {value}%
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-white/14 pt-2.5 text-[11.5px] leading-[1.35] text-white/85">
        {SAMPLE_LABEL}
      </p>
    </div>
  );
}
