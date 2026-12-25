import { motion } from "framer-motion";
import { WHO } from "./content";
import { EASE_ENTER, ONCE } from "./easing";
import { Reveal } from "./motion";

/** High-contrast orange brand band defining ideal Shopify store fit. */
export function WhoItsFor() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="who-title"
      className="bg-orange py-12 text-ink md:py-16 lg:py-20"
    >
      <div className="shell grid items-center gap-x-14 gap-y-6 lg:grid-cols-[480px_1fr]">
        <Reveal>
          <h2
            id="who-title"
            className="title text-[clamp(28px,3.5vw,48px)] leading-[1.04] text-ink"
          >
            {WHO.title}
          </h2>
        </Reveal>
        <div>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[16px] leading-[1.55] text-pretty text-ink lg:text-[17.5px]">
              {WHO.body}
            </p>
          </Reveal>
          <motion.ul
            className="mt-5 flex flex-wrap gap-2"
            initial="hidden"
            whileInView="shown"
            viewport={ONCE}
            transition={{ staggerChildren: 0.05, delayChildren: 0.12 }}
          >
            {WHO.tags.map((tag) => (
              <motion.li
                key={tag}
                className="rounded-full bg-white px-4 py-2 text-[14px] leading-[1.3] font-semibold text-ink"
                variants={{ hidden: { opacity: 0, scale: 0.92 }, shown: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.35, ease: EASE_ENTER }}
              >
                {tag}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
