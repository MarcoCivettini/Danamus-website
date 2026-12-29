# Danamus project context

Local companion to the vendored Cloudflare skill (see `SOURCE.txt`). Read it
before any security review of the Danamus website (`marcocivettini/danamus-website`)
or the Danamus app (`marcocivettini/danamus`). It maps the trust boundaries of
the product so a focused review starts from the right places. The same file
lives in both repositories: keep the two copies identical.

Product constraint that shapes the threat model: video analysis runs only on the
user's device. No video, frame, file name or path may leave the device. The only
outbound traffic is the update check, the read of the public feature rules
(`https://danamus.com/app/policy-v1.json`), consent-based anonymous analytics
and anonymous feedback.

## Surfaces and the invariant each one must hold

### Website (Astro static site on Cloudflare Pages, danamus.com)

| Surface | Source | Invariant |
| --- | --- | --- |
| Feedback endpoint `POST /api/feedback` | `functions/api/feedback.ts`, `db/feedback.sql` | Accepts only the fixed schema (rating, optional text ≤ 1000, trigger, version ≤ 32, os); bounded body; parameterized D1 insert; stores no IP, user agent or header. CORS is not an auth control: any client can post, so abuse is bounded only by the Cloudflare rate limiting rule (outside the repo, validate in the dashboard). |
| Download pages `/download/<id>/` and `/download/<id>/file` | `src/pages/download/[id].astro`, `public/_redirects`, `src/site.config.ts` | Redirect targets are fixed HTTPS URLs on `downloads.danamus.com`; no user input reaches a redirect (no open redirect). |
| Third-party scripts | `src/layouts/Base.astro` | Only the Cloudflare Web Analytics beacon; any new external script is a supply-chain change to review. |
| Response headers | (none in repo: no `public/_headers`) | CSP, `X-Content-Type-Options`, `Referrer-Policy`, framing policy are not set by the repo; check what Cloudflare adds before claiming either way. |
| Agent tooling | `.mcp.json`, `.claude/settings.json`, `.claude/hooks/` | API keys only from env (`ORIGINKIT_API_KEY`, `API_KEY_21ST`), stdio MCP servers pinned to an exact version, push hook intact. |

### App (Tauri 2 desktop + iOS, Next.js frontend in the webview)

| Surface | Source | Invariant |
| --- | --- | --- |
| Webview hardening | `src-tauri/tauri.conf.json` (`app.security.csp`, `withGlobalTauri`), `src-tauri/capabilities/*.json` | `connect-src` lists only `self`, IPC, `https://danamus.com` and the local `danvideo` scheme; opener limited to `https://danamus.com/*`; no `fs` plugin permissions granted to the webview. `script-src 'unsafe-inline'` plus `withGlobalTauri` means any HTML injection becomes full IPC access: never render untrusted HTML (`dangerouslySetInnerHTML`, `innerHTML`). |
| `danvideo` URI scheme | `src-tauri/src/lib.rs` (`danvideo_response`) | Serves any absolute path the webview asks for, by design (videos live anywhere on disk). It is safe only while the webview runs no untrusted script; treat it as the file-read primitive an XSS would use. |
| Tauri commands taking paths | `src-tauri/src/lib.rs`, `desktop.rs`, `export.rs`, `analysis/` | Same-principal by design (the user picks the files); flag them only together with a way for untrusted content to drive them. |
| Feature rules | app `src-tauri/src/access.rs`, `src/lib/access/access.ts`; website `policy/`, `scripts/policy/sign.mjs`, `.github/workflows/sign-policy.yml` | Ed25519-signed; the app verifies every read and refuses an older `serial` or date; the private key is only the `POLICY_SIGNING_KEY` secret (environment restricted to `main`) and the owner's copy; data only; never blocks opening or deleting what exists; no identifier is sent. |
| Updater | `tauri.conf.json` `plugins.updater`, `src-tauri/src/app_update.rs`, `.github/workflows/release.yml`, `scripts/release/make-latest-json.mjs` | HTTPS manifest at `downloads.danamus.com/desktop/latest.json`; every update verified against the minisign public key in `tauri.conf.json`; the private key exists only as the `TAURI_SIGNING_PRIVATE_KEY` secret of the release job. The package and manifest saved in `updates/` are untrusted: verified again before every install, with the signed version matching the manifest; at most one automatic install per package. |
| Build inputs | `scripts/setup-ffmpeg.mjs`, `scripts/setup-ort-ep.mjs`, `pnpm-workspace.yaml`, `Cargo.lock` | Every downloaded binary pinned by SHA-256; git dependencies pinned in `Cargo.lock`; install scripts allowed only for listed packages. |
| Release pipeline | `.github/workflows/release.yml` | Jobs that run third-party code (install, build) should hold the least token permissions; secrets (signing key, Apple, R2) reach only the steps that use them. |
| Usage analytics (Aptabase, EU) | `src/lib/analytics/usageAnalytics.ts`, `src-tauri/src/lib.rs` | Nothing is sent without consent; event names and props are fixed; `cleanErrorMessage` must remove every path, URL and file name, including paths with spaces and without a media extension (for example `C:\Users\<Name Surname>\...`). Add a test case for each new error source. |
| In-app feedback | `src/lib/feedback/sendFeedback.ts` | Payload limited to the endpoint's schema; queued feedback lives only in `localStorage`. |
| Debug-only tooling | `tauri-plugin-pilot` in `Cargo.toml`, `lib.rs` | Registered only under `debug_assertions`; never in a release build. |

## How to run a review here

- Before a push (website hook, or by convention in the app): guidance mode on
  the diff, using the table rows the diff touches.
- When asked to verify the security of the site or the app: guidance mode over
  every row above, plus `pnpm audit --prod` (and `cargo audit` when installed),
  separating what ships to users from build and dev tooling. Use full audit
  mode only when the user asks for a full audit or report files.
- Never probe danamus.com, downloads.danamus.com, the D1 database or Aptabase:
  facts that live in the Cloudflare or Aptabase dashboards are
  `needs_validation` items for the owner.
