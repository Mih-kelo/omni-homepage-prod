import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HERO, NAV_LINKS, SHOPIFY_APP_URL } from "./content";
import { EASE_ENTER } from "./easing";
import { ScanCta } from "./ScanCta";
import { SectionLink } from "./SectionLink";
import { Logo } from "./ui";

type NavItem = (typeof NAV_LINKS)[number];

function itemKey(item: NavItem): string {
  return "to" in item ? item.to : item.hash;
}

/** Id of the tracked anchor section currently crossing the middle of the viewport. */
function useSectionInView(ids: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!ids.length) {
      setCurrent(null);
      return;
    }
    const inView = new Set<string>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inView.add(target.id);
          else inView.delete(target.id);
        }
        setCurrent(ids.find((id) => inView.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    }
    return () => {
      watcher.disconnect();
      setCurrent(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return current;
}

interface NavLinkProps {
  item: NavItem;
  deferScroll?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/** Routes "How it works" to /how-it-works, "Pricing" to /#pricing (or /pricing), and "FAQ" to #faq. */
function NavLink({ item, deferScroll, ...props }: NavLinkProps) {
  const pathname = useLocation({ select: (location) => location.pathname });

  if ("to" in item) {
    return (
      <Link to={item.to} aria-current={pathname === item.to ? "page" : undefined} {...props} />
    );
  }

  if (item.hash === "pricing" && pathname === "/pricing") {
    return <Link to="/pricing" aria-current="page" {...props} />;
  }

  const page = item.hash === "faq" ? (pathname === "/pricing" ? "/pricing" : "/how-it-works") : "/";

  return <SectionLink hash={item.hash} page={page} deferScroll={deferScroll} {...props} />;
}

export function SiteNav() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const trackedIds =
    pathname === "/"
      ? (["pricing"] as const)
      : pathname === "/how-it-works" || pathname === "/pricing"
        ? (["faq"] as const)
        : ([] as const);
  const section = useSectionInView(trackedIds);

  const current =
    section ??
    (pathname === "/how-it-works" ? "/how-it-works" : pathname === "/pricing" ? "pricing" : null);

  return (
    <motion.header
      layoutRoot
      className="site-header fixed inset-x-0 top-0 z-50 h-16 border-b border-ink/10 bg-white/98 backdrop-blur-md"
    >
      <div className="shell grid h-full grid-cols-[1fr_auto] items-center nav:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          aria-label="Omni Target home"
          className="justify-self-start"
          onClick={() => {
            if (pathname === "/" && window.location.hash) {
              window.history.replaceState(null, "", "/");
            }
          }}
        >
          <Logo className="h-7 md:h-8" />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-8 max-nav:hidden lg:gap-10">
          {NAV_LINKS.map((item) => {
            const key = itemKey(item);
            return (
              <NavLink key={key} item={item} className="relative py-2 text-sm font-medium text-ink">
                <span className="link-line">{item.label}</span>
                {current === key && (
                  <motion.span
                    key={pathname}
                    layoutId="nav-dot"
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 -ml-[3px] size-1.5 rounded-full bg-ink"
                    transition={{ duration: 0.3, ease: EASE_ENTER }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end max-nav:hidden">
          <a
            href={SHOPIFY_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-[background-color,color,transform] duration-200 hover:bg-orange hover:text-ink active:scale-[0.97]"
          >
            {HERO.ctaPrimary}
          </a>
        </div>

        <MobileMenu />
      </div>
    </motion.header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const pathname = useLocation({ select: (location) => location.pathname });
  const pendingScrollRef = useRef<{ hash?: string; top?: boolean; nav?: boolean } | null>(null);

  const handleSelectItem = (item: NavItem) => {
    if ("to" in item) {
      pendingScrollRef.current = pathname === item.to ? { top: true } : { nav: true };
      setOpen(false);
      return;
    }

    if (item.hash === "pricing") {
      if (pathname === "/pricing") {
        pendingScrollRef.current = { top: true };
      } else if (pathname === "/") {
        pendingScrollRef.current = { hash: "pricing" };
      } else {
        pendingScrollRef.current = { nav: true };
      }
    } else if (item.hash === "faq") {
      if (pathname === "/how-it-works" || pathname === "/pricing") {
        pendingScrollRef.current = { hash: "faq" };
      } else {
        pendingScrollRef.current = { nav: true };
      }
    }
    setOpen(false);
  };

  useEffect(() => {
    if (open) return;
    const pending = pendingScrollRef.current;
    if (!pending) return;

    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    const startedAt = performance.now();
    let frameId = 0;

    const runWhenUnlocked = () => {
      const locked =
        document.body.hasAttribute("data-scroll-locked") ||
        getComputedStyle(document.body).overflow === "hidden";

      if (locked && performance.now() - startedAt < 350) {
        frameId = requestAnimationFrame(runWhenUnlocked);
        return;
      }

      pendingScrollRef.current = null;
      if (pending.top) {
        window.scrollTo({ top: 0, behavior });
      } else if (pending.hash) {
        const el = document.getElementById(pending.hash);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, top), behavior });
        }
      }
    };

    frameId = requestAnimationFrame(runWhenUnlocked);
    return () => cancelAnimationFrame(frameId);
  }, [open, reduced]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60rem)");
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="-mr-2 grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-mist active:scale-95 nav:hidden"
      >
        <Menu aria-hidden="true" className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            if (!pendingScrollRef.current) return;
            // Prevent Radix from refocusing the header menu button at y=0, which snaps scroll back to top.
            event.preventDefault();
          }}
          className="menu-sheet fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white px-6 pb-8 text-ink outline-none"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink/10">
            <Link
              to="/"
              aria-label="Omni Target home"
              onClick={() => {
                pendingScrollRef.current = pathname === "/" ? { top: true } : { nav: true };
                setOpen(false);
              }}
            >
              <Logo className="h-7" />
            </Link>
            <Dialog.Close
              aria-label="Close menu"
              className="-mr-2 grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-mist active:scale-95"
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>

          <nav aria-label="Main" className="mt-4 divide-y divide-ink/12 border-b border-ink/12">
            <Link
              to="/"
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={() => {
                pendingScrollRef.current = pathname === "/" ? { top: true } : { nav: true };
                setOpen(false);
              }}
              className="flex items-center justify-between py-4 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.025em] text-ink"
            >
              Home
              <ChevronRight aria-hidden="true" className="size-5 text-ink/45" strokeWidth={2} />
            </Link>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={itemKey(item)}
                item={item}
                deferScroll
                onClick={() => handleSelectItem(item)}
                className="flex items-center justify-between py-4 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.025em] text-ink"
              >
                {item.label}
                <ChevronRight aria-hidden="true" className="size-5 text-ink/45" strokeWidth={2} />
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            <ScanCta label={HERO.ctaPrimary} className="w-full justify-center" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
