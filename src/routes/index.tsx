import { createFileRoute } from "@tanstack/react-router";
import { AdPlan } from "@/components/landing/AdPlan";
import { HERO } from "@/components/landing/content";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Guardrails } from "@/components/landing/Guardrails";
import { Hero } from "@/components/landing/hero/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Paradox } from "@/components/landing/Paradox";
import { Pricing } from "@/components/landing/Pricing";
import { Statement } from "@/components/landing/Statement";
import { Testimonial } from "@/components/landing/Testimonial";
import { WhoItsFor } from "@/components/landing/WhoItsFor";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Omni Target | Know What to Advertise Before You Spend on Meta",
      description:
        "Omni Target reads your Shopify order history to find the product first time buyers actually start with, then builds your Meta campaign and pushes it to Ads Manager as a draft.",
      preview: HERO.body,
      path: "/",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Statement />
      <Paradox />
      <HowItWorks />
      <AdPlan />
      <Guardrails />
      <Testimonial />
      <Pricing />
      <WhoItsFor />
      <Faq />
      <FinalCta />
    </>
  );
}
