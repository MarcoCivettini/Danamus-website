// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Base path: "/" by default (danamus.com on Cloudflare Pages); a sub-path such as "/Danamus-website/" for other hosts.
const base = process.env.SITE_BASE ?? "/";
const site = process.env.SITE_URL ?? "https://danamus.com";

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "ignore",
  // "assets" instead of "_astro": names starting with "_" are reserved by the claude.ai preview host.
  build: { format: "directory", inlineStylesheets: "always", assets: "assets" },
  vite: { plugins: [tailwindcss()] },
});
