import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SHOPIFY_APP_URL } from "./content";

interface ScanCtaProps {
  label: string;
  className?: string;
  /** Optional tone when placed on a dark surface. */
  variant?: "dark" | "orange";
}

/** Primary install CTA pointing directly to the Shopify App Store listing. */
export function ScanCta({ label, className, variant = "dark" }: ScanCtaProps) {
  return (
    <a
      href={SHOPIFY_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-6 text-[15.5px] font-semibold transition-[background-color,color,transform,box-shadow] duration-200 ease-enter active:scale-[0.98]",
        variant === "dark"
          ? "bg-ink text-white shadow-[0_10px_24px_rgb(8_10_18/0.18)] hover:-translate-y-0.5 hover:bg-orange hover:text-ink hover:shadow-[0_14px_30px_rgb(8_10_18/0.22)]"
          : "bg-orange text-ink shadow-[0_10px_24px_rgb(255_106_0/0.25)] hover:-translate-y-0.5 hover:bg-[#E05A00] hover:text-ink",
        className,
      )}
    >
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-[18px] transition-transform duration-200 ease-enter group-hover:translate-x-1"
        strokeWidth={2.2}
      />
    </a>
  );
}
