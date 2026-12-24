# Site Publishing Specification

## Purpose

Defines how the website is built and published: a static build with no runtime backend, automatic deployment to Cloudflare Pages at danamus.com from the main branch, and a private preview for review before anything is public.

## Requirements

### Requirement: The site builds to static files
The site SHALL build into a folder of static files (HTML, CSS, JavaScript, media) that can be served by any static host, with no server-side code at runtime and no runtime requests to third-party CDNs. The only exception SHALL be the app feedback function at `/api/feedback` (app-feedback-endpoint), which serves no page.

#### Scenario: Serving the build
- **WHEN** the build folder is served by a plain static file server
- **THEN** every page, style, script, font and media item loads from that folder

### Requirement: The site works under a sub-path
The build SHALL work both at a domain root and under a sub-path such as `/Danamus-website/`, with the base path set in one configuration value. The public deployment SHALL build for the domain root; a sub-path build is used only for other hosts.

#### Scenario: Domain root build
- **WHEN** the site is built with the base path set to `/` and served at `https://danamus.com/`
- **THEN** all links, styles, fonts and media resolve without 404 errors

#### Scenario: GitHub Pages project URL
- **WHEN** the site is built with the base path `/Danamus-website/` and served under that path
- **THEN** all links, styles, fonts and media resolve without 404 errors

### Requirement: Main is deployed to production automatically
A push to the `main` branch SHALL build the site and deploy it to Cloudflare Pages as the production deployment at `https://danamus.com/`. The build SHALL run the media-rights and legal checks first. A failed build or check SHALL NOT replace the deployed site.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main` and the build succeeds
- **THEN** the new build is published at `https://danamus.com/`

#### Scenario: Broken build
- **WHEN** a commit is pushed to `main` and the build fails
- **THEN** the previously deployed site stays online

### Requirement: A private preview is available before going public
Each pull request SHALL get a preview deployment of its built site at its own URL, updated on every push to the pull request. Preview deployments SHALL be reachable only by the owner after signing in, and SHALL NOT be indexed by search engines.

#### Scenario: Review before publishing
- **WHEN** a pull request that changes the site is opened
- **THEN** the pull request shows a link to its preview deployment, and the owner can open it after signing in

#### Scenario: Stranger opens a preview link
- **WHEN** someone who is not the owner opens a preview deployment URL
- **THEN** they see a sign-in page and not the site

### Requirement: The page meets performance targets
On a mid-range phone profile, the landing page SHALL reach Largest Contentful Paint under 2.5 s, Cumulative Layout Shift under 0.1, and a Lighthouse performance score of at least 90.

#### Scenario: Lighthouse mobile run
- **WHEN** Lighthouse runs on the built page with its default mobile profile
- **THEN** performance is at least 90, LCP is under 2.5 s and CLS under 0.1

### Requirement: The public site is served at danamus.com
The deployed site SHALL be served at `https://danamus.com/`, at the domain root, over HTTPS with a valid certificate. Requests to `http://danamus.com` and to `www.danamus.com` SHALL redirect to the matching page on `https://danamus.com/`. Absolute URLs in the pages (canonical link, Open Graph URL and image) SHALL use `https://danamus.com`.

#### Scenario: Visiting the domain
- **WHEN** a visitor opens `https://danamus.com/`
- **THEN** the landing page loads with a valid HTTPS certificate and all styles, fonts and media load without 404 errors

#### Scenario: Visiting www or plain HTTP
- **WHEN** a visitor opens `http://www.danamus.com/prezzi/`
- **THEN** the browser ends on `https://danamus.com/prezzi/`

#### Scenario: Shared link preview
- **WHEN** the pricing page is shared in a chat app
- **THEN** its canonical and Open Graph URLs start with `https://danamus.com/`

### Requirement: Redirects are declared in the repository
The site SHALL support HTTP redirects (status 301 or 302) from a path on `danamus.com` to another path or to an external URL, declared in a versioned file of the repository and applied by the host on the next deployment.

#### Scenario: Adding a redirect
- **WHEN** a redirect from `/prova-redirect` to `https://danamus.com/prezzi/` is declared in that file and deployed
- **THEN** a request to `https://danamus.com/prova-redirect` answers with an HTTP redirect to `https://danamus.com/prezzi/`

### Requirement: Search engines get the site's structure
The site SHALL serve a `robots.txt`, a `sitemap.xml` listing every indexed page with its language alternates, a `404.html` for unknown URLs, and `SoftwareApplication` structured data on the landing page without ratings.

#### Scenario: Unknown URL
- **WHEN** a visitor requests a URL that does not exist
- **THEN** the response is the not-found page with status 404
