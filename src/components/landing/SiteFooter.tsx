import { Link } from "@tanstack/react-router";
import { FOOTER, SHOPIFY_APP_URL, SUPPORT_EMAIL } from "./content";
import { Logo } from "./ui";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/12 bg-white text-ink">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link to="/" aria-label="Omni Target home">
            <Logo className="h-7" />
          </Link>
          <p className="text-[13.5px] text-ink/78">{FOOTER.tagline}</p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2.5 text-[13.5px] font-medium"
        >
          <Link to="/how-it-works" className="link-line">
            How it works
          </Link>
          <Link to="/pricing" className="link-line">
            Pricing
          </Link>
          <Link to="/privacy" className="link-line">
            Privacy
          </Link>
          <Link to="/terms" className="link-line">
            Terms
          </Link>
          <a href={SHOPIFY_APP_URL} target="_blank" rel="noopener noreferrer" className="link-line">
            Shopify App Store
          </a>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link-line">
            {SUPPORT_EMAIL}
          </a>
        </nav>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-ink/8 py-5 text-xs leading-relaxed text-ink/80">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-2">
          <p>
            © {new Date().getFullYear()} {FOOTER.copyright}
          </p>
          <p className="max-w-[720px] text-pretty wide:max-w-none">{FOOTER.disclaimer}</p>
        </div>
        <p className="text-ink/72">{FOOTER.sampleNote}</p>
      </div>
    </footer>
  );
}
