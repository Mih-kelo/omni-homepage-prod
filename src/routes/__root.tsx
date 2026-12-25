import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { FAQ, SITE_URL } from "@/components/landing/content";
import { SiteShell } from "@/components/landing/SiteShell";
import appCss from "../styles.css?url";

/** In public/, so its address stays the same and links already shared keep their picture. */
const PREVIEW_IMAGE = `${SITE_URL}/og-image.jpg?v=2`;
const PREVIEW_ALT =
  "Omni Target. Know what to advertise before you spend on Meta. Your bestseller is not always your best first ad. A catalog grid with one product highlighted in orange.";

/** Entrances start hidden and wait for a scroll. With scripts off, show their end state. */
const NO_SCRIPT_CSS = [
  '[style*="opacity:0"]{opacity:1!important}',
  'main section [style*="transform"]{transform:none!important}',
  '[style*="clip-path"]{clip-path:none!important}',
].join("");

const primaryButton =
  "inline-flex items-center justify-center rounded-full border border-ink bg-ink px-6 py-3 text-[15px] font-semibold text-white transition-transform duration-200 ease-enter hover:-translate-y-0.5 active:scale-[0.98]";

function NotFoundComponent() {
  return (
    <div className="shell flex min-h-[78svh] flex-col items-center justify-center pt-[76px] text-center">
      <h1 className="font-display text-[clamp(120px,22vw,260px)] leading-[0.8] font-bold tracking-[-0.055em]">
        4<span className="text-orange">0</span>4
      </h1>
      <h2 className="title mt-10 text-[clamp(28px,3vw,40px)]">Page not found</h2>
      <p className="mt-3 text-ink/72">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className={`${primaryButton} mt-8`}>
        Go home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="shell flex min-h-[78svh] flex-col items-center justify-center pt-[76px] text-center">
      <h1 className="title text-[clamp(34px,4.4vw,60px)]">This page didn't load</h1>
      <p className="mt-4 text-ink/72">
        Something went wrong on our end. You can try refreshing or head back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className={primaryButton}
        >
          Try again
        </button>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-ink px-6 py-3 text-[15px] font-semibold transition-colors duration-200 hover:bg-cloud"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Omni Target | Know What to Advertise Before You Spend on Meta" },
      { name: "author", content: "Omni Target" },
      { name: "robots", content: "max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Omni Target" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: PREVIEW_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: PREVIEW_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: PREVIEW_IMAGE },
      { name: "twitter:image:alt", content: PREVIEW_ALT },
      { name: "theme-color", content: "#FFFFFF" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Outfit:wght@600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js). Not in development, so local visits are not counted. */}
        {import.meta.env.PROD && (
          <>
            <script async src="https://www.googletagmanager.com/gtag/js?id=G-MTXLCEKC54" />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-MTXLCEKC54');`,
              }}
            />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.omnitarget.co/#organization",
                  name: "Omni Target",
                  legalName: "Omni Target LTD",
                  alternateName: ["OmniTarget", "Omni Target Shopify App"],
                  url: "https://www.omnitarget.co",
                  logo: `${SITE_URL}/android-chrome-512x512.png`,
                  description:
                    "Find the product to advertise first using your Shopify orders, then push a draft campaign to Meta Ads Manager.",
                  sameAs: ["https://apps.shopify.com/omni-target"],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.omnitarget.co/#website",
                  url: "https://www.omnitarget.co",
                  name: "Omni Target",
                  publisher: {
                    "@id": "https://www.omnitarget.co/#organization",
                  },
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://www.omnitarget.co/#software",
                  name: "Omni Target",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Shopify",
                  description:
                    "Know what to advertise before you spend on Meta. Turn your Shopify order history into a Meta campaign pushed to Ads Manager as a draft.",
                  url: "https://www.omnitarget.co",
                  offers: {
                    "@type": "AggregateOffer",
                    lowPrice: "18",
                    highPrice: "79",
                    priceCurrency: "USD",
                  },
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://www.omnitarget.co/#faq",
                  mainEntity: FAQ.items.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: item.a,
                    },
                  })),
                },
              ],
            }),
          }}
        />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT_CSS }} />
        </noscript>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteShell>
        <Outlet />
      </SiteShell>
    </QueryClientProvider>
  );
}
