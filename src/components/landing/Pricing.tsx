import { Link } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";
import { DRAFT_TRUTH_LINE, PRICING } from "./content";
import { Headline, Reveal } from "./motion";
import { Plans } from "./Plans";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-white pt-12 pb-6 md:pt-16 md:pb-8 lg:pt-20 lg:pb-10"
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

        <div className="mt-8">
          <Plans />
        </div>

        <Reveal className="mx-auto mt-7 flex max-w-[740px] flex-col items-center gap-2 text-center text-[14px] leading-[1.55] text-ink/78">
          <p className="max-w-[580px] text-balance font-medium text-ink">{PRICING.trialNote}</p>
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
