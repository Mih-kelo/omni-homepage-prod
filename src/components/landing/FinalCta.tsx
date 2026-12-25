import { DRAFT_TRUTH_LINE, FINAL_CTA } from "./content";
import { Headline, Reveal } from "./motion";
import { ScanCta } from "./ScanCta";

interface FinalCtaProps {
  title?: readonly string[];
  body?: string;
}

/** Focused closing call to action: subtle top glow, headline, one clean line, CTA, and muted draft note. */
export function FinalCta({ title = FINAL_CTA.title, body = FINAL_CTA.body }: FinalCtaProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-white pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-8 lg:pb-20"
    >
      <div className="shell">
        <div className="relative overflow-clip rounded-[28px] bg-ink px-6 py-12 text-center text-white sm:px-10 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgb(255_106_0/0.22),transparent_72%)]"
          />
          <div className="relative">
            <Headline
              id="cta-title"
              lines={title}
              className="title mx-auto max-w-[780px] text-[clamp(30px,4.4vw,56px)] leading-[1.04] text-white"
            />
            <Reveal delay={0.06}>
              <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[1.55] text-pretty text-white/82 md:text-[18px]">
                {body}
              </p>
            </Reveal>
            <Reveal delay={0.12} className="mt-7 flex flex-col items-center">
              <ScanCta label={FINAL_CTA.primary} variant="orange" />
              <p className="mt-4 text-[13px] leading-5 text-white/65">{DRAFT_TRUTH_LINE}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
