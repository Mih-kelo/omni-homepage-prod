import { STATEMENT } from "./content";

/** Manifesto bridge: second sentence renders at full contrast with no scroll animation. */
export function Statement() {
  return (
    <section className="border-t border-ink/8 bg-white py-12 md:py-16 lg:py-20">
      <div className="shell font-display text-[clamp(28px,4.4vw,58px)] leading-[1.08] font-semibold tracking-[-0.034em]">
        <p className="text-[#6C707E]">{STATEMENT.quiet}</p>
        <p className="mt-2 text-ink">
          <span className="lg:block">{STATEMENT.loud[0]} </span>
          <span className="lg:block">
            {STATEMENT.loud[1].slice(0, -1)}
            <span className="text-orange">.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
