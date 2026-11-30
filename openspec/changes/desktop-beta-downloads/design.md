# Design

## Context

`Cta.astro` renders one button per entry of `site.platforms` (`href: null` → "In arrivo"). The site is static on Cloudflare Pages with `public/_redirects` (change `custom-domain`). The installers live on `downloads.danamus.com/desktop/latest/` with fixed names (app change `desktop-beta-release`). The site loads no third-party resources and sets no cookies.

## Goals / Non-Goals

**Goals:** right installer in one click; all versions reachable; no site change per release.
**Non-Goals:** showing the version number (would need a runtime request or a rebuild per release); Linux; iOS download.

## Decisions

### Detection in the browser, links in HTML
The button is rendered with all three links in the HTML (works without JS). A small inline script picks the recommendation: `navigator.userAgentData?.platform` when available, else `navigator.userAgent` (`Mac` without touch → macOS; `Windows` → Windows; iPhone/iPad, including iPadOS reporting "Macintosh" with `maxTouchPoints > 1`, → no recommendation). Apple silicon is the default on Mac because browsers cannot reliably tell Intel apart (Safari reports "Intel" on every Mac); Intel is one click away in the dropdown.
Alternative: server-side detection (Pages Functions) — adds runtime code for no gain.

### Dropdown as a disclosure menu
A split button: primary link + toggle `button` with `aria-haspopup="menu"`, `aria-expanded`; list of links with `role="menu"`/`menuitem`; Escape and outside click close, focus returns to the toggle. Motion follows the site tokens (transitions.dev dropdown).

### Redirects
```
/download/macos-arm64  https://downloads.danamus.com/desktop/latest/Danamus-macos-arm64.dmg  302
/download/macos-x64    https://downloads.danamus.com/desktop/latest/Danamus-macos-x64.dmg    302
/download/windows-x64  https://downloads.danamus.com/desktop/latest/Danamus-windows-x64-setup.exe  302
```
302 (not 301) so browsers do not cache a redirect that may change.

### Configuration
`site.downloads = { beta: true, signed: false, desktop: [{ id, label, href }] }`; iOS stays in `platforms` with `href: null`. Setting `signed: true` hides the first-launch note.

### Privacy text
Legal basis for the update check: legitimate interest in keeping the installed software secure and working (art. 6.1.f), as for the hosting logs; Cloudflare as processor, same transfer wording as the hosting section.

## Risks / Trade-offs

- [Links live before the first release] → merge this change only after the app's 0.1.0 is published (or the `/download/*` paths would redirect to missing files).
- [Wrong recommendation on unusual browsers] → the dropdown always offers every version.
