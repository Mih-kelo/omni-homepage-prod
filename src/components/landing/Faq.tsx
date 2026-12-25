import * as Accordion from "@radix-ui/react-accordion";
import { Mail, Plus } from "lucide-react";
import { FAQ, SUPPORT_EMAIL } from "./content";
import { Headline, Reveal } from "./motion";

interface FaqProps {
  title?: readonly string[];
}

/** Clean accessible accordion FAQ without subhead or decorative left bars. */
export function Faq({ title = [FAQ.title] }: FaqProps) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-12 md:py-16 lg:py-24">
      <div className="shell lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-24">
          <Headline
            id="faq-title"
            lines={title}
            className="title text-[clamp(30px,3.5vw,48px)] leading-[1.04]"
          />
          <Reveal delay={0.06}>
            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-ink/12 bg-white px-4 py-3 text-sm">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-ink">
                <Mail aria-hidden="true" className="size-4" strokeWidth={2.2} />
              </span>
              <div className="leading-snug">
                <p className="text-[12px] text-ink/72">{FAQ.supportLead}</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-ink underline underline-offset-4"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-8 lg:mt-0">
          <Accordion.Root
            type="single"
            collapsible
            defaultValue="item-0"
            className="divide-y divide-ink/14 border-y border-ink/14"
          >
            {FAQ.items.map(({ q, a }, i) => (
              <Accordion.Item key={q} value={`item-${i}`}>
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-offset-2">
                    <span className="font-display text-[18px] leading-[1.25] font-bold tracking-[-0.02em] text-ink sm:text-[20px]">
                      {q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/12 bg-white text-ink transition-[transform,background-color,color] duration-200 ease-enter group-data-[state=open]:rotate-45 group-data-[state=open]:border-ink group-data-[state=open]:bg-ink group-data-[state=open]:text-white"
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
        </Reveal>
      </div>
    </section>
  );
}
