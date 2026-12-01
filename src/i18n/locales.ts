/**
 * Languages of the site (spec: site-localization). Italian is the source
 * language and lives at the root; every other language is served under its
 * prefix with the same page slugs ("/de/prezzi/").
 */
export const locales = ["it", "en", "de", "fr", "es", "pt", "pl", "ja", "ko", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";

export interface LocaleInfo {
  /** BCP 47 tag for `lang`, `hreflang` and `Intl`. */
  tag: string;
  /** Open Graph locale. */
  og: string;
  /** Name of the language in the language itself, for the switcher. */
  name: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  it: { tag: "it-IT", og: "it_IT", name: "Italiano" },
  en: { tag: "en-US", og: "en_US", name: "English" },
  de: { tag: "de-DE", og: "de_DE", name: "Deutsch" },
  fr: { tag: "fr-FR", og: "fr_FR", name: "Français" },
  es: { tag: "es-ES", og: "es_ES", name: "Español" },
  pt: { tag: "pt-BR", og: "pt_BR", name: "Português" },
  pl: { tag: "pl-PL", og: "pl_PL", name: "Polski" },
  ja: { tag: "ja-JP", og: "ja_JP", name: "日本語" },
  ko: { tag: "ko-KR", og: "ko_KR", name: "한국어" },
  zh: { tag: "zh-CN", og: "zh_CN", name: "简体中文" },
};

/** Languages served under a prefix. */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

/** localStorage key of the language chosen in the footer (the only value the site stores). */
export const LOCALE_STORAGE_KEY = "danamus.locale";

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
