import { ArrowUpRight, Star } from "lucide-react";
import { SHOPIFY_REVIEWS_URL, TESTIMONIAL } from "./content";
import { Reveal } from "./motion";

/** Verbatim Shopify App Store review with one-review context. */
export function Testimonial() {
  return (
    <section
      id="reviews"
      aria-labelledby="testimonial-heading"
      className="bg-mist py-12 md:py-16 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-[920px] rounded-[28px] border border-ink/12 bg-white p-7 shadow-[0_14px_40px_rgb(8_10_18/0.05)] sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] font-semibold text-ink/75">{TESTIMONIAL.eyebrow}</p>
              <div
                aria-label="5 out of 5 stars"
                className="inline-flex items-center gap-1 text-ink"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} aria-hidden="true" className="size-4 fill-ink stroke-ink" />
                ))}
              </div>
            </div>

            <h2 id="testimonial-heading" className="sr-only">
              Merchant review from the Shopify App Store
            </h2>

            <blockquote className="mt-6 font-display text-[clamp(22px,2.7vw,32px)] leading-[1.3] font-semibold tracking-[-0.025em] text-pretty text-ink">
              “{TESTIMONIAL.quote}”
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-5">
              <div>
                <p className="font-display text-[16px] font-bold text-ink">{TESTIMONIAL.author}</p>
                <p className="mt-0.5 text-[13px] text-ink/75">{TESTIMONIAL.source}</p>
              </div>
              <a
                href={SHOPIFY_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/18 px-4 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink hover:bg-mist"
              >
                {TESTIMONIAL.linkLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
