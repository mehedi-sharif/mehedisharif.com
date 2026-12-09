import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";
import AutoImport from "astro-auto-import";
import { defineConfig } from "astro/config";
import remarkCollapse from "remark-collapse";
import remarkToc from "remark-toc";
import config from "./src/config/config.json";

// https://astro.build/config
export default defineConfig({
  output: "static",
  outDir: "./dist-cloudflare",
  compressHTML: true,
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwind()] },
  site: config.site.base_url ? config.site.base_url : "http://examplesite.com",
  base: config.site.base_path ? config.site.base_path : "/",
  // Match Cloudflare Pages: accept page URLs with or without a final slash.
  trailingSlash: "ignore",
  redirects: { "/business-roast": "/mirror-as-a-service/" },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !/\/(posts\/sample-post|payment-request|meet|business-roast|100-days|100days)\/?$/.test(
          new URL(page).pathname,
        ),
    }),
    AutoImport({
      imports: [
        "@/shortcodes/Button",
        "@/shortcodes/Accordion",
        "@/shortcodes/Notice",
        "@/shortcodes/Video",
        "@/shortcodes/Youtube",
        "@/shortcodes/Tabs",
        "@/shortcodes/Tab",
      ],
    }),
    mdx(),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [
          remarkCollapse,
          {
            test: "Table of contents",
          },
        ],
      ],
    }),
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
});
