/** Every word and destination on the marketing site lives here. */

export const SITE_URL = "https://www.omnitarget.co";
export const SHOPIFY_APP_URL = "https://apps.shopify.com/omni-target";
export const SHOPIFY_REVIEWS_URL = "https://apps.shopify.com/omni-target/reviews";
export const LOGIN_URL = "https://app.omnitarget.co/login";
export const SUPPORT_EMAIL = "hello@omnitarget.co";

export const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Omni Target on Instagram",
    href: "https://www.instagram.com/omnitarget",
  },
  {
    id: "facebook",
    label: "Omni Target on Facebook",
    href: "https://www.facebook.com/omnitarget1",
  },
  {
    id: "x",
    label: "Omni Target on X",
    href: "https://x.com/omni_target",
  },
  {
    id: "linkedin",
    label: "Omni Target on LinkedIn",
    href: "https://www.linkedin.com/company/omni-target",
  },
] as const;

export const DRAFT_TRUTH_LINE = "Draft only. You launch. Nothing spends until you turn it on.";

/** Top navigation destinations. */
export const NAV_LINKS = [
  { label: "How it works", to: "/how-it-works" as const },
  { label: "Pricing", hash: "pricing" as const },
  { label: "FAQ", hash: "faq" as const },
] as const;

export const HERO = {
  eyebrow: "For Shopify merchants running Meta ads",
  titleLine1: "Know what to advertise",
  titleLine2: "before you spend on Meta.",
  body: "Omni Target finds the product your first-time buyers actually start with, then builds the Meta campaign and pushes it to Ads Manager as a draft. You add the creative and launch.",
  ctaPrimary: "Start 7-day free trial",
  note: "Draft only. Nothing spends until you launch it. Read-only on Shopify.",
  productName: "Waterproof Daily Chain Necklace",
  winnerSubtitle: "Best first product to advertise",
} as const;

export const STATEMENT = {
  quiet: "Meta’s algorithm can find buyers for almost anything.",
  loud: ["The expensive mistake is feeding it", "the wrong product first."],
} as const;

export const PARADOX = {
  title: ["Your bestseller is not always", "your best first ad."],
  bestseller: {
    label: "Your bestseller",
    name: "Signature Signet Ring",
    primaryText: "Mostly repeat buyers",
    secondaryText: "Few first-time buyers",
    verdict: "Do not lead with this.",
  },
  gateway: {
    label: "Best first product",
    status: "Our call",
    name: "Waterproof Daily Chain Necklace",
    primaryText: "Mostly first-time buyers",
    secondaryText: "Few repeat buyers",
    verdict: "Lead with this.",
  },
} as const;

export const WHAT_YOU_GET = {
  title: ["From your Shopify orders", "to a Meta ad draft"],
  tiles: [
    {
      n: "01",
      title: "Best first product",
      line: "Finds the product first time buyers start with, not repeat fans.",
    },
    {
      n: "02",
      title: "Campaign brief with hooks and budget",
      line: "Three ad angles, feed copy, audience, and a starting daily budget.",
    },
    {
      n: "03",
      title: "Stock, margin and return checks",
      line: "Checks variant stock, unit margin, and return rates before you spend.",
    },
    {
      n: "04",
      title: "Push to Ads Manager as a draft",
      line: "Creates a draft in Meta Ads Manager. You add creative and launch. Nothing spends automatically.",
    },
  ],
  moreLink: "See how it works and view a sample brief",
} as const;

export const HOW_IT_WORKS_PAGE = {
  meta: {
    title: "How It Works | Omni Target",
    description:
      "See how Omni Target reads Shopify orders, checks stock, margin and returns, builds a Meta campaign brief, and pushes a draft to Ads Manager.",
  },
  title: ["How Omni Target works"],
  body: "Your Shopify orders in, a Meta campaign draft out. You add creative and launch. Nothing spends automatically.",
} as const;

export const HOOKS = [
  "Waterproof 18k gold PVD built for showers, workouts, and daily wear, without tarnishing.",
  "Why 4 out of 5 first time Aurelia buyers start their collection with this exact chain.",
  "Fine jewelry weight at an everyday entry price, worn solo or layered in seconds.",
] as const;

export const STEPS = {
  title: ["Three steps from orders", "to a Meta draft"],
  subtitle: "Your orders in, a draft campaign out.",
  install: {
    n: "01",
    title: "We split first orders from repeat orders.",
    body: "Install the app from the Shopify App Store. Shopify access stays read only for your orders, products, stock, and returns without changing anything in your store.",
    pills: ["Orders", "Products", "Stock", "Returns"],
  },
  scan: {
    n: "02",
    title: "We find the product new buyers actually start with.",
    body: "Instead of boosting what repeat fans already love, we look at which product brings in first time buyers and check stock, margin, and returns.",
    chart: "First time buyer share by product",
    bars: [
      { name: "Daily Chain Necklace", value: 81, lead: true },
      { name: "Classic Hoop Earrings", value: 44, lead: false },
      { name: "Signature Signet Ring", value: 12, lead: false },
    ],
  },
  launch: {
    n: "03",
    title: "We push the campaign to your Meta Ads Manager as a draft.",
    body: "You add creative, check the budget, and launch. Draft only. Nothing spends automatically.",
    cardHeader: "Draft pushed to Ads Manager",
    values: [
      { what: "Starting budget", text: "$28 / day" },
      { what: "Audience", text: "Exclude past buyers" },
    ],
  },
} as const;

export const AD_PLAN = {
  title: ["What goes into your", "Meta ad draft"],
  body: "Each brief names the product to lead with, a starting budget, and the checks behind it.",
  gateway: {
    label: "Product to lead with",
    name: "Waterproof Daily Chain Necklace",
    share: 81,
    shareLabel: "First time buyer share",
    stats: ["$48 average order", "34% order again in 60 days"],
  },
  hooks: { label: "Three angles to test", status: "Written in your store tone" },
  ad: {
    label: "Sample feed ad",
    platform: "IG & FB Feed",
    brand: "Aurelia Studio",
    monogram: "AS",
    sponsored: "Sponsored",
    primaryText:
      "Designed to stay on through morning workouts, ocean swims, and everything after. Meet the waterproof 18k gold PVD chain most Aurelia customers choose first.",
    imageAlt: "Close up of a person wearing a fine gold chain with a small round pendant.",
    domain: "aureliastudio.com",
    headline: "The Waterproof Daily Chain",
    description: "18k Gold PVD, tarnish free",
    cta: "Shop Now",
  },
  budget: {
    label: "Starting budget",
    amount: 28,
    per: "/ day",
    note: "Starting budget based on your average order value.",
  },
  checks: {
    label: "Checks before you spend",
    items: [
      "Enough stock to run ads.",
      "Margin looks healthy.",
      "Returns are within a normal range (<4%).",
    ],
  },
  setup: {
    label: "Meta campaign setup",
    rows: [
      ["Campaign type", "Sales (Advantage+ or Manual)"],
      ["Optimization", "Website purchases, 7-day click"],
      ["Who to target", "People who have never bought from you"],
    ],
    launchLabel: "How to launch",
    launchText:
      "Omni Target pushes this brief to your Meta Ads Manager as a draft. You add your creative, check the budget, and launch when ready. Nothing spends automatically.",
  },
} as const;

export const GUARDRAILS = {
  title: ["Sometimes we will tell you", "not to advertise a product."],
  body: "Before we recommend a product, we check three things that quietly waste ad money.",
  cards: [
    {
      id: "repeat-trap",
      badge: "Hold",
      title: "Mostly repeat buyers",
      description:
        "Flags top selling products bought mostly by existing fans, so you spend on a product that brings in people who have never bought from you.",
    },
    {
      id: "stock-depth",
      badge: "Pause",
      title: "Running low on stock",
      description:
        "Checks how many units are left in each size or variant before you spend, so an ad does not send buyers to an out of stock page.",
    },
    {
      id: "return-bleed",
      badge: "Review",
      title: "Too many returns or thin margin",
      description:
        "Checks past return rates and recorded unit cost so a product with heavy refunds or thin margin does not look like a winner.",
    },
  ],
  followUp: {
    label: "Beyond the first order",
    title: "We check whether new buyers come back within 60 days.",
    body: "Finding a product that gets a first order is half the job. We also check how often first time buyers place a second order within 60 days.",
    stat: {
      value: 34,
      suffix: "%",
      label: "First time buyers who ordered again within 60 days",
    },
  },
} as const;

export const TESTIMONIAL = {
  eyebrow: "Shopify App Store review",
  quote:
    "Connected it to our store and had a complete Meta campaign brief within minutes. The recommended budget and audience targeting aligned well with our actual customer profiles. Great tool for solo founders or lean teams who need structured ad plans before spending.",
  author: "K | KASA",
  source: "5 stars from our first App Store review (K | KASA)",
  linkLabel: "Read review on the Shopify App Store",
} as const;

export interface Plan {
  slug: "launch" | "growth" | "scale";
  name: string;
  usdMonthly: number;
  briefsPerMonth: number;
  audience: string;
  badge?: string;
  features: readonly string[];
  cta: string;
  accent?: boolean;
}

export const PLAN_SHARED_FEATURES = [
  "Store scan",
  "Best first product recommendation",
  "Meta campaign brief",
  "Push to Ads Manager as a draft",
  "Guardrail checks before spend",
] as const;

// TODO(Michael): Confirm how existing legacy credit buyers are honoured after moving to monthly plans.
export const PRICING = {
  title: ["Start free for 7 days.", "Then pick a plan."],
  subhead:
    "Every plan pushes your campaign to Meta Ads Manager as a draft. You add creative, check the budget, and launch when ready.",
  includedLabel: "Included in every plan",
  trialNote:
    "7-day free trial on every plan. Trial includes 1 brief and 1 draft push. Full monthly brief limit starts after the trial converts.",
  plans: [
    {
      slug: "launch",
      name: "Launch",
      usdMonthly: 18,
      briefsPerMonth: 5,
      audience: "For solo founders testing their first product.",
      features: ["5 briefs per month", "7-day free trial included"],
      cta: "Start 7-day free trial",
    },
    {
      slug: "growth",
      name: "Growth",
      usdMonthly: 39,
      briefsPerMonth: 15,
      audience: "For stores testing new products every week.",
      badge: "Most popular",
      features: ["15 briefs per month", "Everything in Launch", "7-day free trial included"],
      cta: "Start 7-day free trial",
      accent: true,
    },
    {
      slug: "scale",
      name: "Scale",
      usdMonthly: 79,
      briefsPerMonth: 40,
      audience: "For bigger catalogs and agencies.",
      features: ["40 briefs per month", "Everything in Growth", "7-day free trial included"],
      cta: "Start 7-day free trial",
    },
  ] satisfies readonly Plan[],
  smallPrint:
    "Prices in USD, billed through Shopify. Cancel anytime. Unused briefs do not roll over.",
  compare: "Compare all plans side by side",
} as const;

export const WHO = {
  title: "For stores that want to check the numbers first.",
  body: "Built for Shopify brands that want a clear answer on which product to advertise first, without guessing or spending hours sorting spreadsheets.",
  tags: ["Stores with several products", "Solo founders", "Small teams", "Agencies"],
} as const;

export const FAQ = {
  title: "Questions merchants ask",
  supportLead: "Still have a question?",
  items: [
    {
      q: "How do you pick the product to advertise first instead of my bestseller?",
      a: "We split first orders from repeat orders. Bestsellers often sell mostly to people who already know you. We look for the product first time buyers actually start with. Then we check stock, margin, returns, and whether those buyers come back within 60 days.",
    },
    {
      q: "How does Meta Ads Manager draft push work?",
      a: "Connect your Meta ad account once. Omni Target creates the campaign as a draft in Ads Manager. It never launches or spends for you. You review everything first. Draft only. You launch. Nothing spends until you turn it on.",
    },
    {
      q: "What happens after my free trial?",
      a: "Your chosen plan starts and Shopify bills you monthly. Cancel before day 7 and you pay nothing.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel in Shopify and you keep access until the end of the paid month.",
    },
    {
      q: "Do unused briefs roll over?",
      a: "No. Your brief limit resets each month.",
    },
    {
      q: "Is ad spend included?",
      a: "No. You pay Meta directly for ads. Omni Target only creates the draft. Omni Target never spends merchant money.",
    },
    {
      q: "What happens to my drafts if I cancel?",
      a: "Drafts already pushed stay in your Meta Ads Manager. You keep control of them.",
    },
    {
      q: "What if I need more briefs?",
      a: "Move to a higher plan. The change applies through Shopify billing.",
    },
    {
      q: "What does Omni Target read from Shopify and Meta?",
      a: "Shopify access stays read only for orders, products, stock, and returns, and we store a snapshot of that data so your dashboard and briefs stay fast. Meta access is used only to create draft campaigns in the ad account you connect. Uninstalling removes your Shopify snapshot within 48 hours of Shopify's redaction webhook. See our Privacy Policy for full details.",
    },
  ],
} as const;

export const FINAL_CTA = {
  title: ["Your orders already show", "which product to lead with."],
  body: "Connect your Shopify store and review your first Meta campaign draft before you spend.",
  primary: "Start 7-day free trial",
} as const;

export const FOOTER = {
  tagline: "Find the product to advertise first, using your own Shopify orders.",
  entity: "Omni Target LTD",
  copyright: "Omni Target LTD. All rights reserved.",
  sampleNote:
    "Product examples and figures shown are sample representations, not customer results.",
  disclaimer:
    "Omni Target is an independent application operated by Omni Target LTD and is not affiliated with Meta Platforms, Inc. Shopify is a registered trademark of Shopify Inc.",
} as const;

export const PRICING_PAGE = {
  meta: {
    title: "Pricing | Omni Target",
    description:
      "Start free for 7 days, then pick Launch ($18/month), Growth ($39/month), or Scale ($79/month). Billed monthly through Shopify in USD.",
  },
  title: ["Start free for 7 days.", "Then pick a plan."],
  body: "Every plan pushes your campaign to Meta Ads Manager as a draft. You add creative, check the budget, and launch when ready. Draft only. You launch. Nothing spends until you turn it on.",
  trust: ["7-day free trial on every plan", "Billed monthly through Shopify"],
  install: "View on Shopify App Store",
  agency: {
    question: "Managing multiple Shopify stores?",
    link: "Contact hello@omnitarget.co",
    href: `mailto:${SUPPORT_EMAIL}?subject=Multi-Store%20Inquiry`,
  },
  guarantee: {
    title: "Draft only Meta push, read only Shopify access",
    body: "Shopify access stays read only for orders, products, stock, and returns. Meta access is used only to create draft campaigns in the ad account you connect. Nothing spends until you turn it on.",
    link: "Open Shopify App Store",
  },
  comparison: {
    title: ["Compare plans", "side by side."],
    body: "Every plan starts with a 7-day free trial (1 brief and 1 draft push) and includes store scans, guardrail checks before spend, and draft push to Meta Ads Manager.",
    scope: "Feature",
  },
  faq: {
    title: ["Questions merchants ask"],
  },
  closing: {
    title: ["Your orders already show", "which product to lead with."],
    body: "Connect your Shopify store and review your first Meta campaign draft before you spend.",
  },
} as const;
