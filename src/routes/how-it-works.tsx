import { createFileRoute } from "@tanstack/react-router";
import { AdPlan } from "@/components/landing/AdPlan";
import { HOW_IT_WORKS_PAGE } from "@/components/landing/content";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Guardrails } from "@/components/landing/Guardrails";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Headline, Reveal } from "@/components/landing/motion";
import { Testimonial } from "@/components/landing/Testimonial";
import { WhoItsFor } from "@/components/landing/WhoItsFor";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => pageHead({ ...HOW_IT_WORKS_PAGE.meta, path: "/how-it-works" }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  const { title, body } = HOW_IT_WORKS_PAGE;
  return (
    <>
      <header className="shell flex flex-col items-center pt-24 pb-4 text-center md:pt-28 lg:pt-32">
        <Headline
          as="h1"
          lines={title}
          className="title text-[clamp(34px,4.8vw,64px)] leading-[1.02]"
        />
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-[600px] text-[16px] leading-[1.55] text-pretty text-ink/80 md:text-[18px]">
            {body}
          </p>
        </Reveal>
      </header>
      <HowItWorks />
      <AdPlan />
      <Guardrails />
      <Testimonial />
      <WhoItsFor />
      <Faq />
      <FinalCta />
    </>
  );
}
