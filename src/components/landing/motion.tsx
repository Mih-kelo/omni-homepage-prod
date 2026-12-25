import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_ENTER, ONCE } from "./easing";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Travel in px. Negative values come from above. */
  y?: number;
  x?: number;
}

/** Fade and settle into place on scroll. */
export function Reveal({ children, className, delay = 0, y = 18, x = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={ONCE}
      transition={{ duration: 0.55, ease: EASE_ENTER, delay }}
    >
      {children}
    </motion.div>
  );
}

interface HeadlineProps {
  lines: readonly string[];
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}

const lineGroup = { hidden: {}, shown: { transition: { staggerChildren: 0.09 } } };
const line = {
  hidden: { y: "118%", opacity: 0 },
  shown: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: EASE_ENTER, opacity: { duration: 0.5 } },
  },
};

/** Groups lines so that each group ends where a sentence does. */
function toSentences(lines: readonly string[]): string[][] {
  const sentences: string[][] = [[]];
  lines.forEach((text, i) => {
    sentences[sentences.length - 1].push(text);
    if (text.endsWith(".") && i < lines.length - 1) sentences.push([]);
  });
  return sentences;
}

/**
 * A headline whose lines rise from behind their own baseline. Phones are too narrow for
 * the set lines, so there every sentence flows as one balanced paragraph and only fades.
 */
export function Headline({ lines, as = "h2", className, id }: HeadlineProps) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Tag
      id={id}
      className={cn("headline", className)}
      variants={lineGroup}
      initial="hidden"
      whileInView="shown"
      viewport={ONCE}
    >
      {toSentences(lines).map((sentence) => (
        <span key={sentence[0]} className="sentence">
          {sentence.map((text) => (
            <span key={text} className="line-mask">
              <motion.span className="block" variants={line}>
                {text}{" "}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

interface CountUpProps {
  to: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  duration?: number;
  className?: string;
}

/** A number that counts to its value the first time it is seen. */
export function CountUp({
  to,
  from = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
  duration = 1.3,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, ONCE);
  const reduced = useReducedMotion();
  const final = `${prefix}${to.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const write = (v: number) => {
      el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
    };
    write(from);
    const count = seen
      ? animate(from, to, { duration, delay, ease: EASE_ENTER, onUpdate: write })
      : undefined;
    return () => {
      count?.stop();
      write(to);
    };
  }, [seen, reduced, from, to, decimals, prefix, suffix, delay, duration]);

  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      {/* The final value holds the width and is what assistive tech reads. */}
      <span className="opacity-0">{final}</span>
      <span ref={ref} aria-hidden="true" className="absolute inset-0 select-none">
        {final}
      </span>
    </span>
  );
}
