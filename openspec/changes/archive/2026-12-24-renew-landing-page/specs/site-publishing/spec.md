## ADDED Requirements

### Requirement: Search engines get the site's structure
The site SHALL serve a `robots.txt`, a `sitemap.xml` listing every indexed page with its language alternates, a `404.html` for unknown URLs, and `SoftwareApplication` structured data on the landing page without ratings.

#### Scenario: Unknown URL
- **WHEN** a visitor requests a URL that does not exist
- **THEN** the response is the not-found page with status 404
