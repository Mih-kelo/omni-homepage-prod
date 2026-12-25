import type { CSSProperties, ReactNode } from "react";
import logo from "@/assets/brand/logo.svg";
import { cn } from "@/lib/utils";
import { SHOPIFY_APP_URL } from "./content";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      width={1123}
      height={245}
      alt="Omni Target"
      className={cn("h-[38px] w-auto", className)}
    />
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-2 text-ink/75", className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
      {children}
    </p>
  );
}

export function ShopifyLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a
      href={SHOPIFY_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("link-line", className)}
    >
      {children}
    </a>
  );
}

/** The four corners of a viewfinder. The parent decides the frame. */
export function Corners({ size = 18, className }: { size?: number; className?: string }) {
  const corners = [
    "top-0 left-0",
    "top-0 right-0 rotate-90",
    "right-0 bottom-0 rotate-180",
    "bottom-0 left-0 -rotate-90",
  ];
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {corners.map((position) => (
        <svg
          key={position}
          viewBox="0 0 18 18"
          width={size}
          height={size}
          className={cn("absolute overflow-visible", position)}
        >
          <path d="M1 18V1H18" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ))}
    </span>
  );
}

interface TickProps {
  className?: string;
  strokeWidth?: number;
}

/** A check mark drawn as one stroke, short leg first, so it can write itself. */
export function Tick({ className, strokeWidth = 2 }: TickProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("fill-none stroke-current", className)}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="tick" pathLength="1" d="M4 12l5 5L20 6" />
    </svg>
  );
}

interface ScanLineProps {
  on: boolean;
  /** The box to read, usually the same one the corners frame. */
  style?: CSSProperties;
  className?: string;
}

/** A line of light that reads its box from top to bottom for as long as it is on. */
export function ScanLine({ on, style, className }: ScanLineProps) {
  return (
    <span aria-hidden="true" data-on={on} className={cn("scan-line", className)} style={style} />
  );
}
