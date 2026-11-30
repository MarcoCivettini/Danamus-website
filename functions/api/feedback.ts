// POST /api/feedback: anonymous session feedback from the Danamus app
// (app-feedback-endpoint). Saves one row in the D1 database bound as
// FEEDBACK_DB; no IP address, user agent or header is stored.

// The few D1 and Pages types used here, so no type package is needed.
interface D1Database {
  prepare(query: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
}
interface Env {
  FEEDBACK_DB?: D1Database;
}
interface Context {
  request: Request;
  env: Env;
}

const ALLOWED_ORIGINS = new Set(["tauri://localhost", "http://tauri.localhost", "https://tauri.localhost"]);
const MAX_BODY_BYTES = 4096;
const MAX_TEXT = 1000;
const MAX_VERSION = 32;
const RATINGS = new Set(["good", "fine", "bad"]);
const TRIGGERS = new Set(["first_analysis", "export", "editing"]);
const OSES = new Set(["macos", "windows", "ios", "android", "linux"]);
const KEYS = new Set(["rating", "text", "trigger", "version", "os"]);

interface Feedback {
  rating: string;
  text: string | null;
  trigger: string;
  version: string;
  os: string;
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("Origin");
  const headers: Record<string, string> = { Vary: "Origin" };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return headers;
}

function reply(request: Request, status: number, extra: Record<string, string> = {}): Response {
  return new Response(null, { status, headers: { ...corsHeaders(request), ...extra } });
}

function parse(body: string): Feedback | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return null;
  const d = data as Record<string, unknown>;
  if (!Object.keys(d).every((k) => KEYS.has(k))) return null;
  const { rating, text, trigger, version, os } = d;
  if (typeof rating !== "string" || !RATINGS.has(rating)) return null;
  if (typeof trigger !== "string" || !TRIGGERS.has(trigger)) return null;
  if (typeof os !== "string" || !OSES.has(os)) return null;
  if (typeof version !== "string" || version.length === 0 || version.length > MAX_VERSION) return null;
  if (text !== undefined && (typeof text !== "string" || text.length > MAX_TEXT)) return null;
  const trimmed = typeof text === "string" ? text.trim() : "";
  return { rating, text: trimmed === "" ? null : trimmed, trigger, version, os };
}

export async function onRequestOptions({ request }: Context): Promise<Response> {
  return reply(request, 204);
}

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const db = env.FEEDBACK_DB;
  // Previews have no binding: nothing is stored there.
  if (!db) return reply(request, 503);
  const declared = Number(request.headers.get("Content-Length") ?? "0");
  if (declared > MAX_BODY_BYTES) return reply(request, 400);
  const raw = await request.arrayBuffer();
  if (raw.byteLength > MAX_BODY_BYTES) return reply(request, 400);
  const feedback = parse(new TextDecoder().decode(raw));
  if (!feedback) return reply(request, 400);
  await db
    .prepare("INSERT INTO feedback (rating, text, trigger, version, os) VALUES (?1, ?2, ?3, ?4, ?5)")
    .bind(feedback.rating, feedback.text, feedback.trigger, feedback.version, feedback.os)
    .run();
  return reply(request, 204);
}

export async function onRequest({ request }: Context): Promise<Response> {
  return reply(request, 405, { Allow: "POST, OPTIONS" });
}
