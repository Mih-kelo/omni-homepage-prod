import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ComparePacks } from "@/components/landing/ComparePacks";
import { PRICING_PAGE } from "@/components/landing/content";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Headline, Reveal } from "@/components/landing/motion";
import { PackPicker } from "@/components/landing/PackPicker";
import { ShopifyLink } from "@/components/landing/ui";
import { useCurrency } from "@/components/landing/useCurrency";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () => pageHead({ ...PRICING_PAGE.meta, path: "/pricing" }),
  component: PricingPage,
});

function PricingPage() {
  const currency = useCurrency();
  const { title, body, trust, install, faq, closing } = PRICING_PAGE;
  return (
    <>
      <header className="shell flex flex-col items-center pt-24 text-center md:pt-28 lg:pt-32">
        <Headline
          as="h1"
          lines={title}
          className="title text-[clamp(34px,4.8vw,64px)] leading-[1.02]"
        />
        <Reveal delay={0.06}>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.55] text-pretty text-ink/80 md:text-[17px]">
            {body}
          </p>
        </Reveal>
        <Reveal
          delay={0.12}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-medium"
        >
          <p className="rounded-full bg-mist px-4 py-2 text-ink">{trust.join(" · ")}</p>
          <ShopifyLink className="inline-flex items-center gap-1 font-semibold text-ink">
            {install}
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
          </ShopifyLink>
        </Reveal>
      </header>
      <PackPicker currency={currency} />
      <ComparePacks currency={currency} />
      <Faq title={faq.title} />
      <FinalCta title={closing.title} body={closing.body} />
    </>
  );
}
