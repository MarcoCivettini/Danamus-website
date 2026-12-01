import { defaultLocale, isLocale, localeInfo, locales, type Locale } from "./locales";
import it, { type Messages } from "./messages/it";
import en from "./messages/en";
import de from "./messages/de";
import fr from "./messages/fr";
import es from "./messages/es";
import pt from "./messages/pt";
import pl from "./messages/pl";
import ja from "./messages/ja";
import ko from "./messages/ko";
import zh from "./messages/zh";

export * from "./locales";
export type { Messages };

const catalogs: Record<Locale, Messages> = { it, en, de, fr, es, pt, pl, ja, ko, zh };

/**
 * Build-time check (site-localization, "Complete translations"): every
 * catalog must have the Italian shape, with the same keys, list lengths and
 * kinds of value, and no empty text where Italian has one.
 */
// Texts whose length or emptiness depends on the language (the headline is
// split into words, Chinese and Japanese put no space between them).
const free = new Set(["hero.headline", "common.space"]);

function compare(source: unknown, other: unknown, path: string, problems: string[]): void {
  if (free.has(path.slice(path.indexOf(".") + 1))) return;
  const kind = (v: unknown) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);
  if (kind(source) !== kind(other) && !(source === null || other === null)) {
    problems.push(`${path}: ${kind(other)} instead of ${kind(source)}`);
    return;
  }
  if (typeof source === "string" && source !== "" && other === "") problems.push(`${path}: empty`);
  if (Array.isArray(source) && Array.isArray(other)) {
    if (source.length !== other.length) problems.push(`${path}: ${other.length} items instead of ${source.length}`);
    source.forEach((v, i) => compare(v, other[i], `${path}[${i}]`, problems));
  } else if (kind(source) === "object") {
    const o = other as Record<string, unknown>;
    for (const [k, v] of Object.entries(source as Record<string, unknown>)) {
      if (!(k in o)) problems.push(`${path}.${k}: missing`);
      else compare(v, o[k], `${path}.${k}`, problems);
    }
    for (const k of Object.keys(o)) if (!(k in (source as object))) problems.push(`${path}.${k}: not in Italian`);
  } else if (typeof source === "function" && typeof other === "function") {
    // Functions returning lists (faq.items) must return the same shape.
    const args = Array.from({ length: source.length }, () => "x");
    const a = (source as (...x: unknown[]) => unknown)(...args);
    if (typeof a !== "string") compare(a, (other as (...x: unknown[]) => unknown)(...args), `${path}()`, problems);
  }
}

const problems: string[] = [];
for (const locale of locales) if (locale !== defaultLocale) compare(it, catalogs[locale], locale, problems);
if (problems.length) throw new Error(`Incomplete translations:\n  - ${problems.join("\n  - ")}`);

export function messages(locale: Locale): Messages {
  return catalogs[locale];
}

const base = () => import.meta.env.BASE_URL.replace(/\/$/, "");

/** Language of a page, from its URL ("/de/prezzi/" → de, "/prezzi/" → it). */
export function localeOf(url: URL): Locale {
  const first = url.pathname.slice(base().length).split("/").filter(Boolean)[0];
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** Path of a page inside the site without base path and language prefix ("/de/prezzi/" → "/prezzi/"). */
export function pagePath(url: URL): string {
  const rest = url.pathname.slice(base().length) || "/";
  const parts = rest.split("/");
  if (isLocale(parts[1]) && parts[1] !== defaultLocale) parts.splice(1, 1);
  const path = parts.join("/") || "/";
  return path.startsWith("/") ? path : `/${path}`;
}

/** URL of `path` (a site path such as "/prezzi/" or "/#faq") in `locale`, with the base path. */
export function localePath(locale: Locale, path: string): string {
  const clean = path.replace(/^\//, "");
  const prefix = locale === defaultLocale ? "" : `${locale}/`;
  return `${base()}/${prefix}${clean}`;
}

/** Every language version of a page, for hreflang and the footer switcher. */
export function alternates(path: string): { locale: Locale; href: string }[] {
  return locales.map((locale) => ({ locale, href: localePath(locale, path) }));
}

/** Fills "{name}" placeholders of a catalog template. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

export function formatPrice(locale: Locale, euro: number): string {
  return new Intl.NumberFormat(localeInfo[locale].tag, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: euro % 1 === 0 ? 0 : 2,
  }).format(euro);
}

/** A calendar date ("2026-12-01") written the way the language writes it. */
export function formatDate(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(localeInfo[locale].tag, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}
