import { createFileRoute } from "@tanstack/react-router";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/hero/Hero";
import { Paradox } from "@/components/landing/Paradox";
import { Pricing } from "@/components/landing/Pricing";
import { Statement } from "@/components/landing/Statement";
import { WhatYouGet } from "@/components/landing/WhatYouGet";
import { pageHead } from "@/lib/seo";

const META_DESCRIPTION =
  "Omni Target is a Shopify app that finds the product first-time buyers start with and pushes your Meta campaign to Ads Manager as a draft. 7-day free trial.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Omni Target | Know what to advertise before you spend on Meta",
      description: META_DESCRIPTION,
      preview: META_DESCRIPTION,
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
      <WhatYouGet />
      <Pricing />
      <FinalCta />
    </>
  );
}
