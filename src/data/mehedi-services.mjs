// What Mehedi's agencies offer, taken from zeon.studio and ghlmegaminds.com.
// The public MCP server sends this list to clients' agents, which judge the fit.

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
  },
  {
    name: "MCP and AI-ready websites",
    agency: ZEON,
    url: "https://zeon.studio/services/web-development",
    includes:
      "MCP layers, structured data and clean APIs so AI agents can read and use a site.",
  },
  {
    name: "UI/UX design",
    agency: ZEON,
    url: "https://zeon.studio/services/ui-ux-design",
    includes:
      "User research, wireframes, prototypes, visual design and design systems for websites and products.",
  },
  {
    name: "Website migration",
    agency: ZEON,
    url: "https://zeon.studio/services/website-migration",
    includes:
      "Moving WordPress, Jekyll and other older sites to Astro, Next.js or Hugo, keeping content, URLs and SEO in place.",
  },
  {
    name: "Headless CMS setup",
    agency: ZEON,
    url: "https://zeon.studio/services/headless-cms-setup",
    includes:
      "Choosing a CMS, content modeling, connecting it to the site and training editors. Works with Sitepins, Sanity, Strapi and others.",
  },
  {
    name: "Shopify development",
    agency: ZEON,
    url: "https://zeon.studio/services/shopify-development-service",
    includes:
      "Custom themes, app integration, checkout improvements, store speed and moves from WooCommerce or BigCommerce.",
  },
  {
    name: "Webflow development",
    agency: ZEON,
    url: "https://zeon.studio/services/webflow-development-service",
    includes:
      "Custom Webflow builds, CMS collections, interactions, gated content and custom code.",
  },
  {
    name: "Website maintenance",
    agency: ZEON,
    url: "https://zeon.studio/services/ongoing-maintenance",
    includes:
      "Monitoring, security updates, bug fixes and content changes for a live site.",
  },
  {
    name: "GoHighLevel setup and CRM",
    agency: GHL,
    url: "https://ghlmegaminds.com/business-owners",
    includes:
      "Building or repairing an account: funnels, pipelines, calendars, email and text follow-up, missed-call text back, A2P registration and review requests.",
  },
  {
    name: "GoHighLevel for coaches",
    agency: ZEON,
    url: "https://zeon.studio/gohighlevel-for-coaches",
    includes:
      "Funnels, courses, memberships, booking and automations, including moves from Kajabi, ClickFunnels, WordPress or Kartra.",
  },
  {
    name: "GoHighLevel SaaS mode and white-label support",
    agency: GHL,
    url: "https://ghlmegaminds.com/resellers",
    includes:
      "SaaS mode setup, Stripe rebilling, client onboarding and daily support under an agency's own brand.",
  },
  {
    name: "GoHighLevel custom apps and integrations",
    agency: GHL,
    url: "https://ghlmegaminds.com/gohighlevel-custom-apps-development",
    includes:
      "Marketplace and private apps, client portals, dashboards, payment gateways, webhooks and n8n or API middleware.",
  },
  {
    name: "Headless GoHighLevel websites",
    agency: ZEON,
    url: "https://zeon.studio/wordpress-to-headless-gohighlevel-migration",
    includes:
      "A fast Astro or Next.js site in front of GoHighLevel, with forms, workflows and pipelines left in place.",
  },
];

export const notOffered = ["Running ad campaigns"];
