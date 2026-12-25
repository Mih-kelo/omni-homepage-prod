import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DRAFT_TRUTH_LINE, HOOKS, SAMPLE_LABEL, STEPS } from "./content";
import { EASE_ENTER } from "./easing";

const { cardHeader, values } = STEPS.launch;

/** Interactive sample draft preview for Step 03. */
export function MetaLaunchCard() {
  const [activeAngle, setActiveAngle] = useState(0);
  const current = HOOKS[activeAngle];

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink">
          <Check aria-hidden="true" className="size-3.5 text-orange" strokeWidth={2.6} />
          {cardHeader}
        </p>
        <div role="tablist" aria-label="Sample ad angles" className="flex items-center gap-1">
          {HOOKS.map((_, i) => {
            const selected = i === activeAngle;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveAngle(i)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors duration-200",
                  selected ? "bg-ink text-white" : "bg-mist text-ink/75 hover:text-ink",
                )}
              >
                Angle {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 min-h-[56px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={activeAngle}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_ENTER }}
            className="text-[14px] leading-[1.45] font-medium text-ink"
          >
            “{current}”
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-ink/10 pt-3 text-[12px] font-medium">
        {values.map(({ text }) => (
          <span key={text} className="rounded-full bg-mist px-2.5 py-1 text-ink">
            {text}
          </span>
        ))}
      </div>

      <p className="mt-2.5 rounded-lg bg-mist px-2.5 py-1.5 text-[11.5px] leading-[1.4] font-semibold text-ink">
        {DRAFT_TRUTH_LINE}
      </p>
      <p className="mt-2 text-[11.5px] leading-[1.35] text-ink/78">{SAMPLE_LABEL}</p>
    </div>
  );
}
