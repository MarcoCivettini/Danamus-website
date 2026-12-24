## Why

The app reads a configuration file from the site (app change `limit-features-remotely`). The site has to publish it and describe the request in the privacy notice before that app version is released.

## What Changes

- Publish `/app/policy-v1.json`, signed, with no rules, and sign it again twice a month (GitHub Actions).
- Privacy notice: the request the app makes.
- No change to pricing, the free-analysis claims or the terms (Marco's choice).

## Capabilities

### New Capabilities

- `app-feature-rules`: the public rules file read by the app.

### Modified Capabilities

- `legal-pages`: the privacy notice describes the request.
