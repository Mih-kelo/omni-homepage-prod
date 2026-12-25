import { useEffect, useState } from "react";

/** `fallback` is used until live rates arrive, or if they never do. */
export const CURRENCIES = [
  { code: "USD", symbol: "$", fallback: 1 },
  { code: "NGN", symbol: "₦", fallback: 1600 },
  { code: "GBP", symbol: "£", fallback: 0.78 },
  { code: "EUR", symbol: "€", fallback: 0.92 },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export interface CurrencyState {
  code: CurrencyCode;
  setCode: (code: CurrencyCode) => void;
  format: (usd: number) => string;
}

const RATES_URL = "https://open.er-api.com/v6/latest/USD";

/**
 * Plan prices in the visitor's chosen currency. Always starts in USD, which is what Shopify
 * bills. Other currencies are display estimates and convert every price on screen consistently.
 */
export function useCurrency(): CurrencyState {
  const [code, setCode] = useState<CurrencyCode>("USD");
  const [rates, setRates] = useState<Partial<Record<CurrencyCode, number>>>({});

  useEffect(() => {
    const request = new AbortController();
    fetch(RATES_URL, { signal: request.signal })
      .then((response) => response.json())
      .then((data: { rates?: Partial<Record<CurrencyCode, number>> }) => {
        if (data.rates) setRates(data.rates);
      })
      .catch(() => {
        // Offline or blocked: fallback rates stay in place.
      });
    return () => request.abort();
  }, []);

  const currentCurrency = CURRENCIES.find((currency) => currency.code === code)!;
  const activeRate = code === "USD" ? 1 : rates[code] || currentCurrency.fallback;

  const format = (usd: number): string => {
    if (code === "USD") return `$${usd}`;
    const local = usd * activeRate;
    const step = code === "NGN" ? 100 : 1;
    return `${currentCurrency.symbol}${(Math.round(local / step) * step).toLocaleString("en-US")}`;
  };

  return { code, setCode, format };
}
