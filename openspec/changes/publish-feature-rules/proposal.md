## Why

The app can now limit optional features remotely (app change `limit-features-remotely`). The site has to publish the rules file and disclose it before the app version that reads it is released.

## What Changes

- Publish `/app/policy-v1.json` with no rules.
- Privacy notice: the rules check. Terms: the extras free during the beta may later be limited.

## Capabilities

### New Capabilities

- `app-feature-rules`: the public rules file read by the app.

### Modified Capabilities

- `legal-pages`: privacy notice and terms describe the rules.
