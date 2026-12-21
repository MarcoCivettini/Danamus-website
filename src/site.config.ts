/**
 * Site-wide configuration: facts only (ids, links, prices, legal details).
 * Visible texts are in the catalogs in src/i18n/messages/ (site-localization).
 * Download targets live here only: set `href` to a URL when a platform has a
 * real download channel; `null` renders the non-clickable "In arrivo" state.
 */
export type Platform = "ios";

export interface PlatformCta {
  platform: Platform;
  name: string;
  href: string | null;
}

/** One desktop installer of the beta (beta-downloads). */
export interface DesktopDownload {
  id: "macos-arm64" | "windows-x64";
  /** Name in the list of versions. */
  name: string;
  /** True when this download can be the recommended primary button for the visitor's system. */
  recommendable: boolean;
  /** Download page that starts the download and is counted by Web Analytics (beta-downloads). */
  href: string;
  /** Stable path of the installer on the site, redirected to the latest one on R2 (public/_redirects). */
  file: string;
}

export interface Plan {
  id: "free" | "pro";
  name: string;
  /** Monthly price in euro, VAT included; null when not announced yet (no amount shown). */
  price: number | null;
  status: "available" | "soon";
}

export const site = {
  name: "Danamus",
  /** Platforms without a download yet ("In arrivo"). */
  platforms: [
    { platform: "ios", name: "iPhone", href: null },
  ] satisfies PlatformCta[],
  /**
   * Desktop beta downloads (beta-downloads). `beta` shows the "Beta" labels;
   * `signed.<os>: false` shows how to open the app the first time on that
   * system (set it to true once its installer is signed; the macOS build is
   * signed, the Windows one is not yet). Apple silicon is the Mac recommendation:
   * there is no Intel Mac build.
   */
  downloads: {
    beta: true,
    signed: { macos: true, windows: false },
    desktop: [
      { id: "macos-arm64", name: "macOS (Apple silicon)", recommendable: true, href: "/download/macos-arm64/", file: "/download/macos-arm64/file" },
      { id: "windows-x64", name: "Windows", recommendable: true, href: "/download/windows-x64/", file: "/download/windows-x64/file" },
    ] satisfies DesktopDownload[],
  },
  /** Plans shown on /prezzi; intro and features are `pricing.plans` in the catalogs. `status: "soon"` shows "In arrivo" and no purchase action. */
  plans: [
    { id: "free", name: "Free", price: 0, status: "available" },
    { id: "pro", name: "Pro", price: null, status: "soon" },
  ] satisfies Plan[],
  /**
   * Details shown on /privacy and /termini. Values in [brackets] are placeholders:
   * the public deploy fails (scripts/check-legal.mjs) until they are filled in
   * and `draft` is false. Leave `address` and `vat` as "" if they do not apply.
   */
  legal: {
    draft: false,
    controller: "Marco Civettini",
    address: "",
    email: "privacy@danamus.com",
    vat: "",
    /** Date of the last update of the legal texts (YYYY-MM-DD), formatted per language. */
    updated: "2026-12-01",
  },
  /**
   * Cloudflare Web Analytics (site-analytics). The token is public by design:
   * it appears in every page. The beacon is rendered only on the production
   * build of `main` (CF_PAGES_BRANCH, set by the Cloudflare Pages build).
   */
  webAnalyticsToken: "42c845172d314104a051ad6fcebc5bfb",
} as const;

/** Prefix a path inside the site with the configured base path. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
