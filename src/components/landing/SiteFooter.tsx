import { Link } from "@tanstack/react-router";
import { FOOTER, SHOPIFY_APP_URL, SOCIAL_LINKS, SUPPORT_EMAIL } from "./content";
import { Logo } from "./ui";

type SocialId = (typeof SOCIAL_LINKS)[number]["id"];

function SocialIcon({ id }: { id: SocialId }) {
  switch (id) {
    case "instagram":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17.25" cy="6.75" r="1.15" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]" fill="currentColor">
          <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.26 0-3.81 1.38-3.81 3.92v2.18H7.88v2.96h2.56V21h3.06Z" />
        </svg>
      );
    case "x":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[16px]" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.03-1.62-4.78-4.14-4.78-1.56 0-2.54.86-2.96 1.67V8.5H9.96c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.65.86-1.33 1.87-1.33 1.32 0 1.85 1 1.85 2.47V19.5h3.26v-6.48Z" />
        </svg>
      );
  }
}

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

      <div className="shell flex flex-col gap-3 border-t border-ink/8 py-5 text-xs leading-relaxed text-ink/80">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p>
            © {new Date().getFullYear()} {FOOTER.copyright}
          </p>
          <div aria-label="Social media" className="-ml-2 flex items-center gap-1 sm:-mr-2 sm:ml-0">
            {SOCIAL_LINKS.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full text-ink/72 transition-colors duration-200 hover:bg-mist hover:text-ink"
              >
                <SocialIcon id={id} />
              </a>
            ))}
          </div>
        </div>
        <p className="text-pretty">{FOOTER.disclaimer}</p>
        <p className="text-ink/72">{FOOTER.sampleNote}</p>
      </div>
    </footer>
  );
}
