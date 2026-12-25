import { Link, useLocation } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";

interface SectionLinkProps {
  /** Id of a section on `page`. */
  hash: string;
  page?: "/" | "/pricing";
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/** Glides to a section of the page you are on, or jumps to it when coming from another. */
export function SectionLink({ hash, page = "/", children, className, onClick }: SectionLinkProps) {
  const reduced = useReducedMotion();
  const here = useLocation({ select: (location) => location.pathname === page });
  const arrived = useLocation({ select: (location) => here && location.hash === hash });
  const scroll = { behavior: here && !reduced ? "smooth" : "auto", block: "start" } as const;

  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!arrived || newTab) return;
    // For a link to the current url the router would keep the scroll position as it is.
    event.preventDefault();
    document.getElementById(hash)?.scrollIntoView(scroll);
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
