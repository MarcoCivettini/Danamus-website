/**
 * Site-wide configuration. Download targets live here only:
 * set `href` to a URL when a platform has a real download channel;
 * `null` renders the non-clickable "In arrivo" state.
 */
export type Platform = "macos-intel" | "ios";

export interface PlatformCta {
  platform: Platform;
  name: string;
  /** Label shown when a link exists. */
  label: string;
  href: string | null;
}

/** One desktop installer of the beta (beta-downloads). */
export interface DesktopDownload {
  id: "macos-arm64" | "windows-x64";
  /** Name in the list of versions. */
  name: string;
  /** Label of the primary button when this is the visitor's system; null: never recommended. */
  label: string | null;
  /** Stable path on the site, redirected to the latest installer (public/_redirects). */
  href: string;
}

export interface Plan {
  id: string;
  name: string;
  /** Monthly price in euro, VAT included; null when not announced yet (no amount shown). */
  price: number | null;
  period: string | null;
  status: "available" | "soon";
  intro: string | null;
  features: readonly string[];
}

export const site = {
  name: "Danamus",
  title: "Danamus · Rivedi solo il gioco delle tue partite di ping pong",
  description:
    "Registri la partita con il telefono, Danamus trova gli scambi e taglia le pause. L'analisi avviene sul tuo dispositivo. Beta gratuita per Mac e Windows, iPhone in arrivo.",
  locale: "it_IT",
  comingSoonLabel: "In arrivo",
  /** Platforms without a download yet ("In arrivo"). */
  platforms: [
    { platform: "macos-intel", name: "Mac Intel", label: "Scarica per Mac Intel", href: null },
    { platform: "ios", name: "iPhone", label: "Scarica per iPhone", href: null },
  ] satisfies PlatformCta[],
  /**
   * Desktop beta downloads (beta-downloads). `beta` shows the "Beta" labels;
   * `signed: false` shows how to open the app the first time (set it to true
   * once the installers are signed). Apple silicon is the Mac recommendation:
   * browsers cannot tell Intel Macs apart. There is no Intel build yet: Mac
   * Intel shows "In arrivo" with iPhone.
   */
  downloads: {
    beta: true,
    signed: false,
    desktop: [
      { id: "macos-arm64", name: "macOS (Apple silicon)", label: "Scarica per Mac", href: "/download/macos-arm64" },
      { id: "windows-x64", name: "Windows", label: "Scarica per Windows", href: "/download/windows-x64" },
    ] satisfies DesktopDownload[],
  },
  /** Plans shown on /prezzi. `status: "soon"` shows "In arrivo" and no purchase action. */
  plans: [
    {
      id: "free",
      name: "Free",
      price: 0,
      period: null,
      status: "available",
      intro: null,
      features: [
        "Analisi automatica degli scambi",
        "Editor per rifinire ogni scambio",
        "Esportazione del video con tutti gli scambi",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      price: null,
      period: null,
      status: "soon",
      intro: "Tutto quello che c'è in Free, più:",
      features: [
        "Esportazione dei singoli scambi come clip separate",
        "Analisi Pro, più precisa",
        "Coda di analisi: aggiungi più video e Danamus li elabora uno dopo l'altro",
        "Caricamento automatico su YouTube",
      ],
    },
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
    updated: "30 novembre 2026",
  },
  /**
   * Cloudflare Web Analytics (site-analytics). The token is public by design:
   * it appears in every page. The beacon is rendered only on the production
   * build of `main` (CF_PAGES_BRANCH, set by the Cloudflare Pages build).
   */
  webAnalyticsToken: "42c845172d314104a051ad6fcebc5bfb",
} as const;

/** Price in euro, formatted the Italian way ("5 €", "0 €"). */
export function formatPrice(euro: number): string {
  return `${euro.toLocaleString("it-IT")} €`;
}

/** Prefix a path inside the site with the configured base path. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
