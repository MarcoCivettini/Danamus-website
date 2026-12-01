## MODIFIED Requirements

### Requirement: Download links are stable across releases
Download buttons SHALL link to a download page per platform on the site, `/download/macos-arm64/` and `/download/windows-x64/`. The page SHALL start the download through `/download/macos-arm64/file` or `/download/windows-x64/file`, which SHALL redirect (HTTP 302) to the latest installers on `downloads.danamus.com`. Publishing a new app version SHALL NOT require a change to the site.

#### Scenario: Redirect
- **WHEN** a visitor requests `https://danamus.com/download/windows-x64/file`
- **THEN** the response is a 302 to `https://downloads.danamus.com/desktop/latest/Danamus-windows-x64-setup.exe`

#### Scenario: Download from the button
- **WHEN** a visitor on Windows clicks "Scarica per Windows"
- **THEN** the page `/download/windows-x64/` opens and the Windows installer starts downloading

#### Scenario: No JavaScript
- **WHEN** the download page loads with JavaScript disabled
- **THEN** the download still starts and a manual download link is shown

### Requirement: First-launch help is shown while builds are unsigned
While the installers are not signed, the download page SHALL show the first-launch steps for its system: on macOS through System Settings → Privacy & Security → "Apri comunque", on Windows through "Ulteriori informazioni" → "Esegui comunque" on the SmartScreen warning, and SHALL say that the warning appears because the beta is not yet signed. Once the configuration marks the builds as signed, the page SHALL show only that the download has started.

#### Scenario: Unsigned beta
- **WHEN** a visitor clicks "Scarica per Mac" while the builds are unsigned
- **THEN** the download page shows the macOS steps and says the warning comes from the beta not being signed yet

#### Scenario: Signed builds
- **WHEN** the configuration marks the builds as signed
- **THEN** the download page shows no first-launch steps

## ADDED Requirements

### Requirement: Downloads are counted per platform
Each download page view SHALL be recorded by the site's visit statistics (site-analytics) under its own path, so that downloads per platform and per day are visible in the Cloudflare Web Analytics dashboard. Download pages SHALL NOT be indexed by search engines.

#### Scenario: Count a download
- **WHEN** a visitor downloads the Mac installer from the production site
- **THEN** a page view of `/download/macos-arm64/` appears in Cloudflare Web Analytics

#### Scenario: Search engines
- **WHEN** a crawler fetches a download page
- **THEN** the page carries `noindex`
