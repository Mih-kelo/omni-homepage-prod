import { Link, useLocation } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";

interface SectionLinkProps {
  /** Id of a section on `page`. */
  hash: string;
  page?: "/" | "/pricing" | "/how-it-works";
  /** Skip immediate scroll so a closing modal/menu can scroll once body lock releases. */
  deferScroll?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/** Glides to a section of the page you are on without leaving a stale hash stuck in the URL. */
export function SectionLink({
  hash,
  page = "/",
  deferScroll = false,
  children,
  className,
  onClick,
}: SectionLinkProps) {
  const reduced = useReducedMotion();
  const here = useLocation({ select: (location) => location.pathname === page });
  const scroll = { behavior: here && !reduced ? "smooth" : "auto", block: "start" } as const;

  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (here && !newTab) {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      onClick?.(event);
      if (!deferScroll) {
        document.getElementById(hash)?.scrollIntoView(scroll);
      }
      return;
    }
    onClick?.(event);
  };

  return (
    <Link
      to={page}
      hash={hash}
      hashScrollIntoView={scroll}
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
