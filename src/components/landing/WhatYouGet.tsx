import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHAT_YOU_GET } from "./content";
import { Headline, Reveal } from "./motion";

/** Four editorial typographic cells covering the Omni Target outcome, zero icon-card clutter. */
export function WhatYouGet() {
  return (
    <section
      id="what-you-get"
      aria-labelledby="what-you-get-title"
      className="bg-white py-12 md:py-16 lg:py-20"
    >
      <div className="shell">
        <div className="mx-auto max-w-[680px] text-center">
          <Headline
            id="what-you-get-title"
            lines={WHAT_YOU_GET.title}
            className="title text-[clamp(30px,3.8vw,50px)] leading-[1.04]"
          />
        </div>

        <Reveal delay={0.05}>
          <div className="mx-auto mt-8 grid max-w-[800px] overflow-hidden rounded-[24px] border border-ink/12 bg-white sm:grid-cols-2 md:mt-10">
            {WHAT_YOU_GET.tiles.map((tile, i) => (
              <article
                key={tile.n}
                className={cn(
                  "flex flex-col p-6 sm:px-8 sm:py-7",
                  i > 0 && "border-t border-ink/10",
                  i === 1 && "sm:border-t-0",
                  i % 2 === 1 && "sm:border-l sm:border-ink/10",
                )}
              >
                <span className="font-mono text-xs font-semibold tracking-[0.06em] text-ink/48">
                  {tile.n}
                </span>
                <h3 className="mt-2.5 font-display text-[21px] leading-[1.2] font-bold tracking-[-0.025em] text-ink sm:text-[23px]">
                  {tile.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.55] text-pretty text-ink/78">
                  {tile.line}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 text-center">
          <Link
            to="/how-it-works"
            className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink"
          >
            <span className="link-line">{WHAT_YOU_GET.moreLink}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 ease-enter group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
