# Proposal

## Why

The macOS build of Danamus is now signed, so Mac visitors no longer see a Gatekeeper warning after the download. The site still tells them to use "Apri comunque" in Privacy & Security, which is now wrong and scary. The Windows installer is still unsigned and keeps its instructions.

## What Changes

- The `signed` flag in the site configuration becomes per system (`signed.macos`, `signed.windows`). macOS is `true`, Windows stays `false`.
- The macOS download page no longer shows the first-launch steps; the Windows page keeps them.
- The unsigned notice and the FAQ answer ("The app won't open the first time") now talk only about Windows and say the Mac app is signed. The unused macOS steps are removed from all ten languages.

## Impact

- Spec `beta-downloads`: first-launch help is per system.
- Spec `landing-faq`: the FAQ answer covers only the Windows warning.
