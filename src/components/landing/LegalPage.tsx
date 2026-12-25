import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Headline, Reveal } from "./motion";

export interface LegalSection {
  /** Heading as printed, number included. */
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  updated: string;
  sections: readonly LegalSection[];
}

const anchor = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^\d+-|-$/g, "");

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <div className="shell pt-[124px] pb-24 lg:pt-[164px] lg:pb-[140px]">
      <Headline
        as="h1"
        lines={[title]}
        className="title text-[clamp(44px,6.1vw,88px)] leading-none"
      />
      <Reveal delay={0.1}>
        <p className="mt-5 font-mono text-[13px] text-ink/72">Last updated: {updated}</p>
      </Reveal>

      <Reveal
        delay={0.18}
        className="mt-12 border-t border-ink/14 pt-10 lg:mt-16 lg:grid lg:grid-cols-[280px_minmax(0,720px)] lg:justify-between lg:gap-x-16 lg:pt-14"
      >
        <nav aria-label="On this page" className="max-lg:hidden">
          <ol className="sticky top-[104px] space-y-2.5 text-sm leading-[1.4]">
            {sections.map((section) => (
              <li key={section.title}>
                <Link
                  to="."
                  hash={anchor(section.title)}
                  className="text-ink/65 transition-colors duration-200 hover:text-ink"
                >
                  {section.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal">
          {sections.map((section) => (
            <section key={section.title} id={anchor(section.title)}>
              <h2>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
