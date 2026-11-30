# Proposal

## Why

The desktop app is about to ship as a public beta (change `desktop-beta-release` in the app repository): version 0.x, installers for Windows and macOS on Cloudflare R2, automatic updates. The site still shows every platform as "In arrivo" and does not say the app is a beta. Visitors should get the right installer for their computer in one click, with the other versions one click away, and know what to expect from a beta.

## What Changes

- **Beta label.** The nav, the hero and the download section show a "Beta" badge; the hero caption becomes "Beta gratuita per Mac e Windows. iPhone in arrivo."
- **Smart download button.** In the hero and in the download section one primary button recommends the installer for the visitor's system ("Scarica per Mac" or "Scarica per Windows"), with a dropdown arrow listing all versions: macOS Apple silicon and Windows (Mac Intel reads "In arrivo": the app has no Intel build yet). Visitors on a phone, tablet or other system get the full list without a recommendation, and iPhone stays "In arrivo". Without JavaScript the page shows the links.
- **Stable download links.** The buttons link to `danamus.com/download/<platform>` paths, redirected (`public/_redirects`) to the "latest" installers on `downloads.danamus.com`, so a new release needs no site change.
- **First-launch help.** Under the download buttons a short note explains, while the builds are unsigned, how to open the app the first time on macOS and on Windows.
- **Privacy notice.** The app section describes the update check: the app contacts `downloads.danamus.com` (Cloudflare) to look for new versions, sending its IP address, version and operating system, and downloads updates from there.

## Capabilities

### New Capabilities
- `beta-downloads`: the recommended download per operating system, the list of all versions, the stable `/download/*` links and the first-launch help.

### Modified Capabilities
- `landing-page`: calls to action use the beta download button for macOS and Windows; the page shows the beta label.
- `legal-pages`: the app section of the privacy notice describes the update check.

## Impact

- `src/site.config.ts` (platforms → download entries), `src/components/Cta.astro` (button + dropdown), a small inline script for OS detection, `Nav.astro`, `Hero.astro`, `FinalCta.astro`, `public/_redirects`, `src/pages/privacy.astro`.
- No new dependencies, no third-party requests: OS detection runs in the browser on `navigator`.
- Depends on the app change publishing to `downloads.danamus.com`; the links go live with the first release.
