import { FINAL_CTA } from "./content";
import { Headline, Reveal } from "./motion";
import { ScanCta } from "./ScanCta";

interface FinalCtaProps {
  title?: readonly string[];
  body?: string;
}

/** Focused closing call to action: headline, one short line, and the button. */
export function FinalCta({ title = FINAL_CTA.title, body = FINAL_CTA.body }: FinalCtaProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-white py-12 md:py-16 lg:py-24">
      <div className="shell">
        <div className="rounded-[28px] bg-ink px-6 py-12 text-center text-white sm:px-10 md:py-16">
          <Headline
            id="cta-title"
            lines={title}
            className="title mx-auto max-w-[780px] text-[clamp(30px,4.4vw,56px)] leading-[1.04] text-white"
          />
          <Reveal delay={0.06}>
            <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[1.55] text-pretty text-white/84 md:text-[18px]">
              {body}
            </p>
          </Reveal>
          <Reveal delay={0.12} className="mt-7 flex justify-center">
            <ScanCta label={FINAL_CTA.primary} variant="orange" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
