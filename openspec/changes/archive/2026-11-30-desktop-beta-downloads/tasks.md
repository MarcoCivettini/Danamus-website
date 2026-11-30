# Tasks

## 1. Configuration and redirects

- [x] 1.1 Add `site.downloads` (beta, signed, the desktop entries, Mac Intel "In arrivo") and keep iOS as "In arrivo". Verify: `pnpm build` passes and the config has the two `/download/*` hrefs.
- [x] 1.2 Add the two 302 rules to `public/_redirects`. Verify: `dist/_redirects` has them; after deploy, `curl -sI https://danamus.com/download/windows-x64` answers 302 to the R2 URL.

## 2. Download button

- [x] 2.1 Rework `Cta.astro` into the split button with dropdown (all links in HTML, menu semantics, Escape/outside click, focus return) and the inline OS detection script. Verify (preview): on a Mac the button reads "Scarica per Mac", on Windows "Scarica per Windows", on an iPhone the list shows without a recommendation; keyboard open/close works; with JS disabled the links show.
- [x] 2.2 Add the first-launch note under the buttons, shown while `signed` is false. Verify: the note is in the built page, and disappears with `signed: true`.

## 3. Beta label and copy

- [x] 3.1 Add the "Beta" badge to the nav, the hero and the download section, and change the hero caption. Verify: the built home page has the badge three times and the new caption.

## 4. Privacy notice

- [x] 4.1 Describe the update check in the app section of `privacy.astro` (Cloudflare, IP/version/OS, purpose, legal basis, no video data), update the "funzioni in arrivo" paragraph and the date. Verify: the built `/privacy/` names the update check and `downloads.danamus.com`.

## 5. Release

- [x] 5.1 (User) After the app's 0.1.0 is on `downloads.danamus.com`, merge and check the two links from the live site. Verify: each downloads the right installer.
