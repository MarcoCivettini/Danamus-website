## Decisions

- **Footage:** "Ben vs Ben H" (BenSucksAtPingPong, YouTube, CC BY), cut and cropped from the app's App Store preview and screenshots (app repo `docs/app-store/`). Credit in the footer of every page. No other footage.
- **Release gating:** favorites, vertical export, light theme, transitions and background export are not in the downloadable 0.2.0. The page presents them; the pull request is merged after 0.3.0 is published.
- **Pricing wording:** favorites and vertical export are "free during the beta" (owner decision pending; recommended option).
- **Download:** the button keeps going through `/download/<id>/` so downloads stay counted. Unknown system or no JavaScript: `/download/`. Phones: share or copy the site link; no email is collected.
- **Theme:** `prefers-color-scheme` only, no toggle. Light values from the app's `globals.css`. Phone frames and video stay dark.
- **Motion without libraries:** CSS transitions, CSS `animation-timeline: view()` for scroll movement (static where unsupported), a small script for the clips. Content is always visible; only transforms move.
- **Hero numbers:** 20 and 5 minutes are a typical match, labelled as such. The rally positions in the hero timeline are illustrative.
- **Vertical video:** an illustration made from the same footage with blurred bands, as the app's export does, labelled as an example.
- **Screenshots:** iPhone captures, captioned as such (no desktop capture with cleared footage exists yet).
- **Comparison:** competitors stay unnamed; claims that could not be verified (queue, missing editor) are dropped and prices are worded "usually".
- **SEO:** no ratings or FAQ structured data.

## Risks

- [Merged before 0.3.0] visitors miss advertised features → stated at the top of the pull request.
- [`animation-timeline` unsupported] elements are static → acceptable.

## Owner feedback on the pull request (23 Dec 2026)

- The interactive editor demo stays in the hero, with the new footage; hero text is one headline and one line. The hero "cut" timeline is dropped.
- The demo video holds rallies only; their timeline places are the real ones read from the app preview.
- "Come funziona" is a short video (real screens with tap marks, then the real recording) with the three steps beside it.
- Feature tags scroll sideways; the comparison is two sides face to face.
- Headings use Barlow Condensed (self-hosted); body text stays Inter. One spacing value between sections.
