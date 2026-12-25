import { motion } from "framer-motion";
import { Bookmark, Check, Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react";
import type { ReactNode } from "react";
import adPhoto from "@/assets/landing/ad-necklace.webp";
import necklace from "@/assets/landing/necklace.webp";
import { cn } from "@/lib/utils";
import { AD_PLAN, DRAFT_TRUTH_LINE, HOOKS, SAMPLE_LABEL } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { CountUp, Headline, Reveal } from "./motion";

const { gateway, hooks, ad, budget, checks, setup } = AD_PLAN;

/** What is in the brief: product to lead with, three angles, feed ad, budget, and checks. */
export function AdPlan() {
  return (
    <section
      id="sample-brief"
      aria-labelledby="plan-title"
      className="bg-mist py-12 md:py-16 lg:py-24"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <Headline
            id="plan-title"
            lines={AD_PLAN.title}
            className="title text-[clamp(30px,3.8vw,52px)]"
          />
          <Reveal delay={0.06} className="max-w-[540px] wide:max-w-[380px]">
            <p className="text-[15.5px] leading-[1.55] text-pretty text-ink/80">{AD_PLAN.body}</p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-5 wide:grid-cols-[380fr_230fr_230fr_310fr]">
          {/* Orange winning product card: flex layout so image NEVER overlaps text or disclaimer */}
          <Tile index={0} className="flex flex-col justify-between bg-orange text-ink">
            <div>
              <TileLabel className="text-ink">{gateway.label}</TileLabel>
              <h3 className="mt-2 font-display text-[24px] leading-[1.1] font-bold tracking-[-0.03em]">
                {gateway.name}
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-[1fr_116px] items-end gap-3 sm:grid-cols-[1fr_132px]">
              <div className="min-w-0">
                <CountUp
                  to={gateway.share}
                  suffix="%"
                  className="block font-display text-[64px] leading-[0.95] font-bold tracking-[-0.05em] sm:text-[72px]"
                />
                <p className="mt-1 text-[14.5px] font-semibold text-ink">{gateway.shareLabel}</p>
                <p className="mt-1.5 text-[12.5px] leading-[1.35] font-medium text-ink">
                  {gateway.stats[0]}
                </p>
                <p className="text-[12.5px] leading-[1.35] font-medium text-ink">
                  {gateway.stats[1]}
                </p>
              </div>
              <img
                src={necklace}
                alt="Waterproof Daily Chain Necklace on a display stand"
                width={460}
                height={612}
                loading="lazy"
                className="w-full max-w-[132px] justify-self-end object-contain"
              />
            </div>

            <p className="mt-4 border-t border-ink/20 pt-3 text-[12px] leading-[1.4] font-semibold text-ink">
              {SAMPLE_LABEL}
            </p>
          </Tile>

          {/* Three angles to test: clean list without tag badges */}
          <Tile
            index={1}
            className="flex flex-col bg-white max-wide:order-3 sm:max-wide:col-span-2 wide:col-span-2"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <TileLabel>{hooks.label}</TileLabel>
              <span className="text-[12.5px] font-medium text-ink/72">{hooks.status}</span>
            </div>
            <ol className="mt-3">
              {HOOKS.map((hook, i) => (
                <li
                  key={hook}
                  className={cn("flex items-start gap-3.5 py-4", i > 0 && "border-t border-ink/10")}
                >
                  <span className="mt-0.5 grid size-[26px] shrink-0 place-items-center rounded-full bg-mist font-display text-[13px] font-bold text-ink">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-[1.45] font-medium text-ink">{hook}</p>
                </li>
              ))}
            </ol>
            <p className="mt-auto border-t border-ink/10 pt-3 text-[12px] leading-[1.4] text-ink/78">
              {SAMPLE_LABEL}
            </p>
          </Tile>

          {/* Sample Feed Ad Preview */}
          <Tile
            index={2}
            className="flex flex-col bg-ink px-5 pb-5 text-white max-wide:order-2 sm:max-wide:row-span-2 wide:row-span-2"
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <TileLabel className="text-white/90">{ad.label}</TileLabel>
              <span className="text-[12px] font-medium text-white/80">{ad.platform}</span>
            </div>
            <AdPreview />
            <p className="mt-3 px-1 text-[12px] leading-[1.4] text-white/85">{SAMPLE_LABEL}</p>
          </Tile>

          {/* Starting budget */}
          <Tile index={3} className="flex flex-col bg-white max-wide:order-2">
            <TileLabel>{budget.label}</TileLabel>
            <p className="mt-5 font-display leading-none font-bold">
              <CountUp
                to={budget.amount}
                prefix="$"
                className="text-[64px] leading-[0.92] tracking-[-0.05em] lg:text-[68px]"
              />
              <span className="ml-1.5 text-[22px] tracking-[-0.03em] text-ink/78">
                {budget.per}
              </span>
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.45] text-ink/80">{budget.note}</p>
            <p className="mt-auto border-t border-ink/10 pt-3 text-[12px] leading-[1.4] text-ink/78">
              {SAMPLE_LABEL}
            </p>
          </Tile>

          {/* Checks before you spend */}
          <Tile
            index={4}
            className="flex flex-col bg-white max-wide:order-4 sm:max-wide:col-span-2 wide:col-span-2"
          >
            <TileLabel>{checks.label}</TileLabel>
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.45] font-medium text-ink">
              {checks.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-ink"
                    strokeWidth={2.4}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-ink/10 pt-3 text-[12px] leading-[1.4] text-ink/78">
              {SAMPLE_LABEL}
            </p>
          </Tile>

          {/* Meta campaign setup + How to launch (full-width balanced bottom bar on desktop) */}
          <Tile
            id="how-to-launch"
            index={5}
            className="flex flex-col bg-white max-wide:order-5 sm:max-wide:col-span-2 wide:col-span-4"
          >
            <div className="grid gap-6 wide:grid-cols-[1.05fr_1fr] wide:items-center wide:gap-8">
              <div>
                <TileLabel>{setup.label}</TileLabel>
                <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-3">
                  {setup.rows.map(([key, value], i) => (
                    <div
                      key={key}
                      className={cn(
                        "py-1.5 sm:py-0",
                        i > 0 && "border-t border-ink/10 sm:border-t-0 sm:border-l sm:pl-5",
                      )}
                    >
                      <dt className="text-[12.5px] font-medium text-ink/72">{key}</dt>
                      <dd className="mt-1 text-[14px] leading-[1.4] font-semibold text-ink">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[18px] bg-mist p-4 sm:p-5">
                <p className="text-[12.5px] font-semibold text-ink/72">{setup.launchLabel}</p>
                <p className="mt-1.5 text-[14px] leading-[1.5] font-medium text-ink">
                  {setup.launchText}
                </p>
                <p className="mt-3 inline-block rounded-lg bg-white px-3 py-1.5 text-[12px] leading-[1.4] font-semibold text-ink shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
                  {DRAFT_TRUTH_LINE}
                </p>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

interface TileProps {
  id?: string;
  index: number;
  className: string;
  children: ReactNode;
}

function Tile({ id, index, className, children }: TileProps) {
  return (
    <motion.div
      id={id}
      className={cn("relative overflow-clip rounded-[24px] px-6 pt-6 pb-6", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={ONCE}
      transition={{ duration: 0.5, ease: EASE_ENTER, delay: index * 0.04 }}
    >
      {children}
    </motion.div>
  );
}

function TileLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[13px] font-semibold text-ink/78", className)}>{children}</p>;
}

/** Realistic Meta Feed Ad preview with distinct primary copy, headline, and link description. */
function AdPreview() {
  return (
    <div className="mt-4 flex grow flex-col overflow-clip rounded-[18px] bg-white text-ink shadow-[0_8px_24px_rgb(0_0_0/0.28)]">
      <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-display text-[11px] font-bold tracking-[0.04em] text-white"
          >
            {ad.monogram}
          </span>
          <p className="text-[13px] leading-[1.2] font-semibold">
            {ad.brand}
            <span className="mt-0.5 block text-[11px] font-normal text-ink/70">{ad.sponsored}</span>
          </p>
        </div>
        <MoreHorizontal aria-hidden="true" className="size-4 text-ink/55" />
      </div>

      <p className="px-3.5 pb-3 text-[12.5px] leading-[1.42] text-ink/88">{ad.primaryText}</p>

      <div className="relative aspect-[4/4.2] w-full overflow-clip border-y border-ink/8 wide:aspect-auto wide:min-h-[200px] wide:grow">
        <img
          src={adPhoto}
          alt={ad.imageAlt}
          width={624}
          height={773}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_78%]"
        />
      </div>

      <div className="flex items-center justify-between gap-2.5 bg-mist px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] text-ink/72">{ad.domain}</p>
          <p className="mt-0.5 truncate text-[12.5px] leading-[1.25] font-semibold text-ink">
            {ad.headline}
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-[1.2] text-ink/72">{ad.description}</p>
        </div>
        <span className="shrink-0 rounded-lg bg-ink px-3 py-2 text-[11.5px] leading-none font-semibold text-white">
          {ad.cta}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="flex items-center justify-between border-t border-ink/8 bg-white px-3.5 py-2 text-ink/60"
      >
        <div className="flex items-center gap-3.5">
          <Heart className="size-4" strokeWidth={1.8} />
          <MessageCircle className="size-4" strokeWidth={1.8} />
          <Send className="size-4" strokeWidth={1.8} />
        </div>
        <Bookmark className="size-4" strokeWidth={1.8} />
      </div>
    </div>
  );
}
