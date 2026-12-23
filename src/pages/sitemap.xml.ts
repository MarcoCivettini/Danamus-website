// site-publishing: every indexed page with its language versions.
import type { APIRoute } from "astro";
import { alternates, localeInfo } from "../i18n";

const pages = ["/", "/download/", "/prezzi/", "/privacy/", "/termini/"];

export const GET: APIRoute = ({ site }) => {
  const abs = (href: string) => new URL(href, site).href;
  const urls = pages.flatMap((page) => {
    const versions = alternates(page);
    const links = [...versions.map((v) => [localeInfo[v.locale].tag, v.href]), ["x-default", versions.find((v) => v.locale === "en")!.href]]
      .map(([tag, href]) => `<xhtml:link rel="alternate" hreflang="${tag}" href="${abs(href)}"/>`)
      .join("");
    return versions.map((v) => `<url><loc>${abs(v.href)}</loc>${links}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
