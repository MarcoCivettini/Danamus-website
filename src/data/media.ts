/**
 * Media manifest: every screenshot and recording shown on the site.
 * Pages reference media only by `id`. To replace a capture, overwrite its file
 * (same name) or change `file`, then update `capturedAt`, size and `footage`.
 *
 * Stills live in src/assets/media/ (optimized at build time).
 * Clips live in public/media/ (pre-encoded H.264, see README) with a poster still.
 */
import fs from "node:fs";
import path from "node:path";
import type { ImageMetadata } from "astro";
import { z } from "zod";
import { messages, type Locale } from "../i18n";

const Footage = z.object({
  /** Where the match footage visible in the capture comes from. */
  source: z.string().min(1),
  /** True only when the footage may be shown publicly. */
  cleared: z.boolean(),
});

const Base = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  platform: z.enum(["macos", "windows", "ios"]),
  /** How the platform was captured (e.g. Windows UI rendered in a browser on the Mac). */
  captureSource: z.string().min(1),
  screen: z.string().min(1),
  alt: z.string().min(8),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  capturedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  footage: Footage,
  /** True while the file is a labelled stand-in (scripts/make-placeholders.mjs). */
  placeholder: z.boolean().default(false),
});

const Still = Base.extend({
  kind: z.literal("still"),
  /** Path relative to src/assets/media/. */
  file: z.string(),
});

const Clip = Base.extend({
  kind: z.literal("clip"),
  /** Path relative to public/media/. */
  file: z.string().endsWith(".mp4"),
  /** Id of the still used as poster. */
  poster: z.string(),
  /** "loop": short silent loop (max 15 s). "demo": the hero editor excerpt (max 150 s). */
  role: z.enum(["loop", "demo"]).default("loop"),
  durationSeconds: z.number().positive(),
}).refine((c) => c.durationSeconds <= (c.role === "demo" ? 150 : 15), {
  message: "clip too long: loops are at most 15 s, the demo excerpt at most 150 s",
});

const Entry = z.discriminatedUnion("kind", [Still, Clip]);
export type MediaEntry = z.infer<typeof Entry>;
export type StillEntry = z.infer<typeof Still>;
export type ClipEntry = z.infer<typeof Clip>;

// Third-party footage under CC BY, credited in the footer (spec: product-media).
const BENVSBEN = { source: "\"Ben vs Ben H\" by BenSucksAtPingPong, https://www.youtube.com/watch?v=2IschurXDoQ, CC BY; cut and cropped", cleared: true };
const APP = "Danamus 0.2.0 on iPhone, App Store screenshot set (app repo docs/app-store)";
const PREVIEW = "Crop of the video area of the app's App Store preview (app repo docs/app-store/previews)";
const DAY = "2026-12-23";

const raw = [
  { kind: "still", id: "ios-picker", platform: "ios", captureSource: APP, screen: "video picker",
    file: "ios/picker.png", width: 1179, height: 2556, capturedAt: DAY, footage: BENVSBEN,
    alt: "Danamus su iPhone: la schermata per scegliere il video della partita." },
  { kind: "still", id: "ios-analysis", platform: "ios", captureSource: APP, screen: "analysis in progress",
    file: "ios/analysis.png", width: 1179, height: 2556, capturedAt: DAY, footage: BENVSBEN,
    alt: "Danamus su iPhone: l'analisi della partita in corso." },
  { kind: "still", id: "ios-editor", platform: "ios", captureSource: APP, screen: "editor",
    file: "ios/editor.png", width: 1179, height: 2556, capturedAt: DAY, footage: BENVSBEN,
    alt: "Danamus su iPhone: l'editor con gli scambi sulla timeline e il pulsante Esporta." },
  { kind: "still", id: "match-poster", platform: "ios", captureSource: PREVIEW, screen: "match",
    file: "match/poster.jpg", width: 792, height: 436, capturedAt: DAY, footage: BENVSBEN,
    alt: "Uno scambio di una partita di ping pong tra due giocatori in palestra." },
  { kind: "still", id: "rally-9", platform: "ios", captureSource: PREVIEW, screen: "match",
    file: "match/rally-9.jpg", width: 792, height: 436, capturedAt: DAY, footage: BENVSBEN,
    alt: "Fotogramma di uno scambio." },
  { kind: "still", id: "rally-16", platform: "ios", captureSource: PREVIEW, screen: "match",
    file: "match/rally-16.jpg", width: 792, height: 436, capturedAt: DAY, footage: BENVSBEN,
    alt: "Fotogramma di uno scambio." },
  { kind: "still", id: "rally-23", platform: "ios", captureSource: PREVIEW, screen: "match",
    file: "match/rally-23.jpg", width: 792, height: 436, capturedAt: DAY, footage: BENVSBEN,
    alt: "Fotogramma di uno scambio." },
  { kind: "clip", id: "match", platform: "ios", captureSource: PREVIEW, screen: "match",
    file: "match.mp4", poster: "match-poster", role: "demo", durationSeconds: 29, width: 792, height: 436,
    capturedAt: DAY, footage: BENVSBEN,
    alt: "Video di una partita di ping pong senza pause tra uno scambio e l'altro." },
] as const;

export const media: MediaEntry[] = z.array(Entry).parse(raw);

/** Ids the page needs; the build fails if any is missing or has no file. */
// Only what the site shows is required (spec: product-media). Other manifest
// entries (older walkthrough captures) stay available but optional.
export const requiredMedia = [
  "match", "match-poster", "rally-9", "rally-16", "rally-23", "ios-picker", "ios-analysis", "ios-editor",
] as const;
export type MediaId = (typeof requiredMedia)[number];

const stills = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/media/**/*.{png,jpg,jpeg,webp}",
  { eager: true },
);

let validated = false;

/** Throws a single error listing every missing or inconsistent media entry. */
export function validateMedia(): void {
  if (validated) return;
  const problems: string[] = [];
  const ids = new Set(media.map((m) => m.id));
  if (ids.size !== media.length) problems.push("duplicate ids in the manifest");
  for (const id of requiredMedia) if (!ids.has(id)) problems.push(`${id}: not in the manifest`);

  for (const m of media) {
    if (m.kind === "still") {
      const img = stills[`../assets/media/${m.file}`]?.default;
      if (!img) {
        problems.push(`${m.id}: missing file src/assets/media/${m.file}`);
      } else if (img.width !== m.width || img.height !== m.height) {
        problems.push(`${m.id}: file is ${img.width}x${img.height}, manifest says ${m.width}x${m.height}`);
      }
    } else {
      const file = path.join(process.cwd(), "public/media", m.file);
      if (!fs.existsSync(file)) problems.push(`${m.id}: missing file public/media/${m.file}`);
      const poster = media.find((p) => p.id === m.poster);
      if (!poster || poster.kind !== "still") problems.push(`${m.id}: poster "${m.poster}" is not a still`);
    }
  }
  if (problems.length) {
    throw new Error(`Media manifest check failed:\n  - ${problems.join("\n  - ")}`);
  }
  validated = true;
}

/** Alternative text in the page language (site-localization); the manifest's `alt` is the Italian one. */
const altFor = (m: MediaEntry, locale: Locale) => {
  const t = messages(locale).media;
  const alt = locale === "it" ? m.alt : (t.alt as Record<string, string>)[m.id] ?? m.alt;
  return m.placeholder ? `${t.placeholder} ${alt}` : alt;
};

export function getStill(id: MediaId, locale: Locale = "it"): StillEntry & { image: ImageMetadata } {
  validateMedia();
  const m = media.find((e) => e.id === id);
  if (!m || m.kind !== "still") throw new Error(`Media "${id}" is not a still`);
  return { ...m, alt: altFor(m, locale), image: stills[`../assets/media/${m.file}`]!.default };
}

export function getClip(id: MediaId, locale: Locale = "it"): ClipEntry & { posterStill: StillEntry & { image: ImageMetadata } } {
  validateMedia();
  const m = media.find((e) => e.id === id);
  if (!m || m.kind !== "clip") throw new Error(`Media "${id}" is not a clip`);
  return { ...m, alt: altFor(m, locale), posterStill: getStill(m.poster as MediaId, locale) };
}
