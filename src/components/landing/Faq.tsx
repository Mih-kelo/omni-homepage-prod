import * as Accordion from "@radix-ui/react-accordion";
import { Mail, Plus } from "lucide-react";
import { FAQ, SUPPORT_EMAIL } from "./content";
import { Headline, Reveal } from "./motion";

interface FaqProps {
  title?: readonly string[];
}

/** Clean accessible accordion FAQ inside a crisp white card, with email contact underneath. */
export function Faq({ title = [FAQ.title] }: FaqProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-12 md:py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="shell lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-24">
          <Headline
            id="faq-title"
            lines={title}
            className="title text-[clamp(30px,3.5vw,48px)] leading-[1.04]"
          />
        </div>

        <Reveal delay={0.06} className="mt-7 lg:mt-0">
          <div className="rounded-[24px] border border-ink/10 bg-white px-5 sm:px-7 shadow-[0_1px_2px_rgb(8_10_18/0.04)]">
            <Accordion.Root
              type="single"
              collapsible
              defaultValue="item-0"
              className="divide-y divide-ink/10"
            >
              {FAQ.items.map(({ q, a }, i) => (
                <Accordion.Item key={q} value={`item-${i}`}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-offset-2">
                      <span className="font-display text-[17.5px] leading-[1.28] font-bold tracking-[-0.02em] text-ink sm:text-[19.5px]">
                        {q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/12 bg-mist text-ink transition-[transform,background-color,color] duration-200 ease-enter group-data-[state=open]:rotate-45 group-data-[state=open]:border-ink group-data-[state=open]:bg-ink group-data-[state=open]:text-white"
                      >
                        <Plus className="size-4" strokeWidth={2.2} />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="faq-content overflow-hidden">
                    <p className="pr-10 pb-5 text-[15px] leading-[1.65] text-pretty text-ink/80">
                      {a}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink">
                <Mail aria-hidden="true" className="size-4" strokeWidth={2.2} />
              </span>
              <p className="text-[14px] font-medium text-ink/80">{FAQ.supportLead}</p>
            </div>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-semibold text-ink underline underline-offset-4 hover:text-orange"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
