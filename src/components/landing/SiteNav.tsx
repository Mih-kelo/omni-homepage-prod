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

/** Id of the nav section that crosses the middle of the screen. */
function useSectionInView(enabled: boolean): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const inView = new Set<string>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inView.add(target.id);
          else inView.delete(target.id);
        }
        setCurrent(NAV_LINKS.find(({ hash }) => inView.has(hash))?.hash ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { hash } of NAV_LINKS) {
      const section = document.getElementById(hash);
      if (section) watcher.observe(section);
    }
    return () => {
      watcher.disconnect();
      setCurrent(null);
    };
  }, [enabled]);

  return current;
}

interface NavLinkProps {
  hash: string;
  deferScroll?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/** The pricing page has its own pricing and FAQ, so there these links stay on it. */
function NavLink({ hash, deferScroll, ...props }: NavLinkProps) {
  const onPricingPage = useLocation({ select: (location) => location.pathname === "/pricing" });
  if (hash === "pricing" && onPricingPage) {
    return <Link to="/pricing" aria-current="page" {...props} />;
  }
  const page = onPricingPage && hash === "faq" ? "/pricing" : "/";
  return <SectionLink hash={hash} page={page} deferScroll={deferScroll} {...props} />;
}

export function SiteNav() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const section = useSectionInView(pathname === "/");
  const current = pathname === "/pricing" ? "pricing" : section;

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
          {NAV_LINKS.map(({ label, hash }) => (
            <NavLink key={hash} hash={hash} className="relative py-2 text-sm font-medium text-ink">
              <span className="link-line">{label}</span>
              {current === hash && (
                <motion.span
                  key={pathname}
                  layoutId={pathname === "/" ? "nav-dot" : undefined}
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-1/2 -ml-[3px] size-1.5 rounded-full bg-ink"
                  transition={{ duration: 0.3, ease: EASE_ENTER }}
                />
              )}
            </NavLink>
          ))}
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

  const handleSelectLink = (hash: string) => {
    const onPricingPage = pathname === "/pricing";
    const staysOnPricing = onPricingPage && (hash === "pricing" || hash === "faq");
    const staysOnHome = pathname === "/";

    if (staysOnPricing && hash === "pricing") {
      pendingScrollRef.current = { top: true };
    } else if (staysOnHome || staysOnPricing) {
      pendingScrollRef.current = { hash };
    } else {
      pendingScrollRef.current = { nav: true };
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
            <Logo className="h-7" />
            <Dialog.Close
              aria-label="Close menu"
              className="-mr-2 grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-mist active:scale-95"
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>

          <nav aria-label="Main" className="mt-4 divide-y divide-ink/12 border-b border-ink/12">
            {NAV_LINKS.map(({ label, hash }) => (
              <NavLink
                key={hash}
                hash={hash}
                deferScroll
                onClick={() => handleSelectLink(hash)}
                className="flex items-center justify-between py-4 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.025em] text-ink"
              >
                {label}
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
