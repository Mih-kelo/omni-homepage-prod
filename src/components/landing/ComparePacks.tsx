import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRICING, PRICING_PAGE } from "./content";
import { Headline, Reveal } from "./motion";
import type { CurrencyState } from "./useCurrency";

/** Column index of Growth (Most popular), counted like table cells: 0 is the feature name. */
const HIGHLIGHTED = 2;

const { title, body, scope } = PRICING_PAGE.comparison;

function Cell({ value, highlighted }: { value: string; highlighted: boolean }) {
  if (value !== "✓") return value;
  return (
    <>
      <Check
        aria-hidden="true"
        className={cn("mx-auto size-[18px]", highlighted && "text-orange")}
        strokeWidth={2.4}
      />
      <span className="sr-only">Included</span>
    </>
  );
}

interface ComparePacksProps {
  currency: CurrencyState;
}

export function ComparePacks({ currency }: ComparePacksProps) {
  const { code, format } = currency;
  const [launch, growth, scale] = PRICING.plans;

  const columns = [
    `${launch.name} (${format(launch.usdMonthly)}/mo)`,
    `${growth.name} (${format(growth.usdMonthly)}/mo)`,
    `${scale.name} (${format(scale.usdMonthly)}/mo)`,
  ];

  const priceRowLabel = code === "USD" ? "Monthly price (USD)" : `Monthly price (est. ${code})`;

  const rows: readonly (readonly string[])[] = [
    [
      priceRowLabel,
      `${format(launch.usdMonthly)} / month`,
      `${format(growth.usdMonthly)} / month`,
      `${format(scale.usdMonthly)} / month`,
    ],
    ["7 day free trial", "1 brief, 1 draft push", "1 brief, 1 draft push", "1 brief, 1 draft push"],
    ["Monthly brief limit", "5 briefs / month", "15 briefs / month", "40 briefs / month"],
    ["Store scan", "✓", "✓", "✓"],
    ["Best first product recommendation", "✓", "✓", "✓"],
    ["Meta campaign brief", "✓", "✓", "✓"],
    ["Push to Ads Manager as a draft", "✓", "✓", "✓"],
    ["Guardrail checks before spend", "✓", "✓", "✓"],
    ["Unused briefs roll over", "No, resets monthly", "No, resets monthly", "No, resets monthly"],
    ["Ad spend included", "No, paid to Meta", "No, paid to Meta", "No, paid to Meta"],
    [
      "Billing and cancellation",
      "Shopify, cancel anytime",
      "Shopify, cancel anytime",
      "Shopify, cancel anytime",
    ],
  ];

  return (
    <section aria-labelledby="compare-title" className="bg-white py-12 md:py-16 lg:py-24">
      <div className="shell flex flex-col items-center text-center">
        <Headline
          id="compare-title"
          lines={title}
          className="title text-[clamp(30px,3.8vw,50px)] leading-[1.04]"
        />
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-[640px] text-[15.5px] leading-[1.55] text-pretty text-ink/78">
            {body}
          </p>
        </Reveal>
      </div>

      <div
        role="region"
        aria-labelledby="compare-title"
        tabIndex={0}
        className="shell mt-8 overflow-x-auto focus-visible:outline-offset-[-4px] lg:mt-12"
      >
        <div className="relative mx-auto min-w-[560px] max-w-[1060px] [--col:130px] [--name:170px] md:min-w-0 md:[--col:22%] md:[--name:34%]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-[calc(var(--name)+var(--col))] w-(--col) rounded-[20px] bg-ink"
          />
          <table className="relative w-full table-fixed border-separate border-spacing-0 text-[14.5px] leading-[1.35] max-md:text-[13px]">
            <thead>
              <tr>
                {[scope, ...columns].map((name, i) => (
                  <th
                    key={name}
                    scope="col"
                    className={cn(
                      "border-b py-5 font-display text-[17px] font-bold tracking-[-0.02em] max-md:text-[14px]",
                      i === 0
                        ? "sticky left-0 z-10 w-(--name) bg-white pr-4 text-left"
                        : "w-(--col) px-2 text-center",
                      i === HIGHLIGHTED ? "border-white/16 text-white" : "border-ink/20 text-ink",
                    )}
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => {
                const last = r === rows.length - 1;
                return (
                  <tr key={row[0]}>
                    {row.map((value, i) =>
                      i === 0 ? (
                        <th
                          key={i}
                          scope="row"
                          className={cn(
                            "sticky left-0 z-10 border-ink/12 bg-white py-4 pr-4 text-left font-medium text-ink",
                            !last && "border-b",
                          )}
                        >
                          {value}
                        </th>
                      ) : (
                        <td
                          key={i}
                          className={cn(
                            "px-2 py-4 text-center",
                            !last && "border-b",
                            i === HIGHLIGHTED
                              ? "border-white/16 font-semibold text-white"
                              : "border-ink/12 text-ink/82",
                          )}
                        >
                          <Cell value={value} highlighted={i === HIGHLIGHTED} />
                        </td>
                      ),
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
