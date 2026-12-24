// What Mehedi's agencies offer, taken from zeon.studio and ghlmegaminds.com.
// The public MCP server and the /agent page both read this file.
// "keywords" help check_fit find a likely match; the client's agent makes the final call.

const ZEON = "Zeon Studio";
const GHL = "GHLMegaMinds";

export const agencies = [
  {
    name: ZEON,
    url: "https://zeon.studio",
    does: "Designs, builds, migrates and maintains websites and web apps.",
  },
  {
    name: GHL,
    url: "https://ghlmegaminds.com",
    does: "Sets up, fixes, supports and extends GoHighLevel for business owners, agencies and SaaS resellers.",
    pricing: "https://ghlmegaminds.com/pricing",
  },
];

export const services = [
  {
    name: "Web development",
    agency: ZEON,
    url: "https://zeon.studio/services/web-development",
    includes:
      "Marketing sites, SaaS landing pages, documentation sites and web apps with Next.js, Astro and Hugo. API and backend integration, speed optimization, testing and launch.",
    keywords: [
      "website",
      "web site",
      "web app",
      "web application",
      "landing page",
      "marketing site",
      "documentation site",
      "docs site",
      "next.js",
      "nextjs",
      "astro",
      "hugo",
      "react",
      "tailwind",
      "frontend",
      "front-end",
      "portfolio site",
      "jamstack",
      "static site",
      "core web vitals",
      "lighthouse",
      "page speed",
      "slow site",
      "saas dashboard",
      "customer portal",
      "internal tool",
    ],
  },
  {
    name: "MCP and AI-ready websites",
    agency: ZEON,
    url: "https://zeon.studio/services/web-development",
    includes:
      "MCP layers, structured data and clean APIs so AI agents can read and use a site.",
    keywords: [
      "mcp",
      "model context protocol",
      "ai-ready",
      "ai ready",
      "llms.txt",
      "structured data",
    ],
  },
  {
    name: "UI/UX design",
    agency: ZEON,
    url: "https://zeon.studio/services/ui-ux-design",
    includes:
      "User research, wireframes, prototypes, visual design and design systems for websites and products.",
    keywords: [
      "ui/ux",
      "ui design",
      "ux design",
      "ux",
      "web design",
      "website design",
      "product design",
      "design system",
      "wireframe",
      "prototype",
      "figma",
      "redesign",
    ],
  },
  {
    name: "Website migration",
    agency: ZEON,
    url: "https://zeon.studio/services/website-migration",
    includes:
      "Moving WordPress, Jekyll and other older sites to Astro, Next.js or Hugo, keeping content, URLs and SEO in place.",
    keywords: [
      "wordpress",
      "jekyll",
      "migrate",
      "migration",
      "replatform",
      "move my site",
      "move our site",
    ],
  },
  {
    name: "Headless CMS setup",
    agency: ZEON,
    url: "https://zeon.studio/services/headless-cms-setup",
    includes:
      "Choosing a CMS, content modeling, connecting it to the site and training editors. Works with Sitepins, Sanity, Strapi and others.",
    keywords: [
      "cms",
      "headless",
      "sanity",
      "strapi",
      "sitepins",
      "contentful",
      "content model",
    ],
  },
  {
    name: "Shopify development",
    agency: ZEON,
    url: "https://zeon.studio/services/shopify-development-service",
    includes:
      "Custom themes, app integration, checkout improvements, store speed and moves from WooCommerce or BigCommerce.",
    keywords: [
      "shopify",
      "woocommerce",
      "bigcommerce",
      "online store",
      "e-commerce",
      "ecommerce",
      "checkout",
    ],
  },
  {
    name: "Webflow development",
    agency: ZEON,
    url: "https://zeon.studio/services/webflow-development-service",
    includes:
      "Custom Webflow builds, CMS collections, interactions, gated content and custom code.",
    keywords: ["webflow"],
  },
  {
    name: "Website maintenance",
    agency: ZEON,
    url: "https://zeon.studio/services/ongoing-maintenance",
    includes:
      "Monitoring, security updates, bug fixes and content changes for a live site.",
    keywords: [
      "maintain my site",
      "maintain our site",
      "website maintenance",
      "site maintenance",
      "website support",
      "website bug",
      "broken site",
    ],
  },
  {
    name: "GoHighLevel setup and CRM",
    agency: GHL,
    url: "https://ghlmegaminds.com/business-owners",
    includes:
      "Building or repairing an account: funnels, pipelines, calendars, email and text follow-up, missed-call text back, A2P registration and review requests.",
    keywords: [
      "gohighlevel",
      "go high level",
      "highlevel",
      "ghl",
      "crm",
      "sales funnel",
      "lead nurturing",
      "missed call",
      "a2p",
      "10dlc",
      "sms campaign",
      "appointment booking",
      "clickfunnels",
      "kajabi",
      "kartra",
    ],
  },
  {
    name: "GoHighLevel for coaches",
    agency: ZEON,
    url: "https://zeon.studio/gohighlevel-for-coaches",
    includes:
      "Funnels, courses, memberships, booking and automations, including moves from Kajabi, ClickFunnels, WordPress or Kartra.",
    keywords: [
      "coaching business",
      "coaching program",
      "online course",
      "membership site",
      "kajabi",
      "kartra",
      "clickfunnels",
    ],
  },
  {
    name: "GoHighLevel SaaS mode and white-label support",
    agency: GHL,
    url: "https://ghlmegaminds.com/resellers",
    includes:
      "SaaS mode setup, Stripe rebilling, client onboarding and daily support under an agency's own brand.",
    keywords: [
      "saas mode",
      "rebilling",
      "white label",
      "white-label",
      "snapshot",
      "sub-account",
      "subaccount",
      "client onboarding",
    ],
  },
  {
    name: "GoHighLevel custom apps and integrations",
    agency: GHL,
    url: "https://ghlmegaminds.com/gohighlevel-custom-apps-development",
    includes:
      "Marketplace and private apps, client portals, dashboards, payment gateways, webhooks and n8n or API middleware.",
    keywords: [
      "gohighlevel app",
      "highlevel app",
      "ghl app",
      "marketplace app",
      "n8n",
      "middleware",
      "webhook",
      "client portal",
      "payment gateway",
      "api integration",
      "workflow automation",
    ],
  },
  {
    name: "Headless GoHighLevel websites",
    agency: ZEON,
    url: "https://zeon.studio/wordpress-to-headless-gohighlevel-migration",
    includes:
      "A fast Astro or Next.js site in front of GoHighLevel, with forms, workflows and pipelines left in place.",
    keywords: [
      "headless gohighlevel",
      "headless ghl",
      "gohighlevel website",
      "ghl website",
    ],
  },
];

export const notOffered = ["Running ad campaigns"];
