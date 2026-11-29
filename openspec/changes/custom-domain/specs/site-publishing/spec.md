## ADDED Requirements

### Requirement: The public site is served at danamus.com
The deployed site SHALL be served at `https://danamus.com/`, at the domain root, over HTTPS with a valid certificate. Requests to `http://danamus.com`, to `www.danamus.com` and to the previous address `https://marcocivettini.github.io/Danamus-website/` SHALL redirect to the matching page on `https://danamus.com/`. Absolute URLs in the pages (canonical link, Open Graph URL and image) SHALL use `https://danamus.com`.

#### Scenario: Visiting the domain
- **WHEN** a visitor opens `https://danamus.com/`
- **THEN** the landing page loads with a valid HTTPS certificate and all styles, fonts and media load without 404 errors

#### Scenario: Visiting www or plain HTTP
- **WHEN** a visitor opens `http://www.danamus.com/prezzi/`
- **THEN** the browser ends on `https://danamus.com/prezzi/`

#### Scenario: Old GitHub Pages link
- **WHEN** a visitor opens `https://marcocivettini.github.io/Danamus-website/`
- **THEN** the browser ends on `https://danamus.com/`

#### Scenario: Shared link preview
- **WHEN** the pricing page is shared in a chat app
- **THEN** its canonical and Open Graph URLs start with `https://danamus.com/`

## MODIFIED Requirements

### Requirement: The site works under a sub-path
The build SHALL work both at a domain root and under a sub-path such as `/Danamus-website/`, with the base path set in one configuration value. The public deployment SHALL build for the domain root; a sub-path build is used only for previews or other hosts.

#### Scenario: Domain root build
- **WHEN** the site is built with the base path set to `/` and served at `https://danamus.com/`
- **THEN** all links, styles, fonts and media resolve without 404 errors

#### Scenario: GitHub Pages project URL
- **WHEN** the site is built with the base path `/Danamus-website/` and served under that path
- **THEN** all links, styles, fonts and media resolve without 404 errors
