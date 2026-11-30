# Spec Delta

## MODIFIED Requirements

### Requirement: The site builds to static files
The site SHALL build into a folder of static files (HTML, CSS, JavaScript, media) that can be served by any static host, with no server-side code at runtime and no runtime requests to third-party CDNs. The only exception SHALL be the app feedback function at `/api/feedback` (app-feedback-endpoint), which serves no page.

#### Scenario: Serving the build
- **WHEN** the build folder is served by a plain static file server
- **THEN** every page, style, script, font and media item loads from that folder
