import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_ENTER } from "./easing";
import { CURRENCIES, type CurrencyCode } from "./useCurrency";

interface CurrencySwitchProps {
  value: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
  /** Unique layoutId per page so the pill never flies across route transitions. */
  layoutId?: string;
}

export function CurrencySwitch({
  value,
  onChange,
  layoutId = "currency-pill",
}: CurrencySwitchProps) {
  return (
    <div
      role="group"
      aria-label="Display currency"
      className="flex w-fit rounded-full bg-cloud p-1 text-sm font-medium"
    >
      {CURRENCIES.map(({ code, symbol }) => (
        <button
          key={code}
          type="button"
          aria-pressed={value === code}
          onClick={() => onChange(code)}
          className="relative rounded-full px-[18px] py-2.5 transition-transform duration-150 active:scale-[0.97] max-sm:px-3.5"
        >
          {value === code && (
            <motion.span
              layoutId={layoutId}
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-ink"
              transition={{ duration: 0.38, ease: EASE_ENTER }}
            />
          )}
          <span
            className={cn(
              "relative transition-colors duration-200",
              value === code ? "text-white" : "text-ink/72",
            )}
          >
            {symbol} {code}
          </span>
        </button>
      ))}
    </div>
  );
}
