# beta-downloads Specification

## Purpose

Defines how a visitor downloads the desktop beta from the site: one recommended installer for their system, the list of every version, stable download links that survive new releases, and help for the first launch.

## Requirements

### Requirement: The download button recommends the visitor's system
On macOS and Windows the button SHALL name that system and start its download through `/download/<id>/`, and SHALL NOT suggest other platforms beyond one link to `/download/`. On an unknown system or without JavaScript it SHALL link to `/download/`. On phones and tablets it SHALL offer to send the site link to a computer (share sheet, or copy to clipboard), collecting no data.

#### Scenario: Windows visitor
- **WHEN** a visitor on Windows presses the button
- **THEN** the Windows download starts and no other platform is offered next to the button except one link

#### Scenario: Phone visitor
- **WHEN** a visitor on a phone presses the button
- **THEN** the share sheet opens, or the link is copied and the button confirms it

### Requirement: Download links are stable across releases
Download buttons SHALL link to `/download/macos-arm64` and `/download/windows-x64` on the site, which SHALL redirect (HTTP 302) to the latest installers on `downloads.danamus.com`. Publishing a new app version SHALL NOT require a change to the site.

#### Scenario: Redirect
- **WHEN** a visitor requests `https://danamus.com/download/windows-x64`
- **THEN** the response is a 302 to `https://downloads.danamus.com/desktop/latest/Danamus-windows-x64-setup.exe`

### Requirement: First-launch help is shown while builds are unsigned
While the installer of a system is not signed, its download page SHALL start the download and show the first-launch steps for that system: on Windows through "Ulteriori informazioni" → "Esegui comunque" on the SmartScreen warning. The page SHALL say that the warning appears because the beta is not yet signed. The steps SHALL be switched off per system from the site configuration (`downloads.signed`) once that system's builds are signed. The macOS build is signed, so its download page SHALL show no first-launch steps.

#### Scenario: Signed macOS build
- **WHEN** a visitor clicks "Scarica per Mac"
- **THEN** the download starts and the page shows no first-launch warning or steps

#### Scenario: Unsigned Windows build
- **WHEN** a visitor picks "Windows" on the `/download/` page while the Windows installer is unsigned
- **THEN** the download starts and the page shows the SmartScreen steps and says the warning comes from the beta not being signed yet by Microsoft

### Requirement: A page lists every platform
`/download/` SHALL list macOS (Apple silicon), Windows and iPhone ("In arrivo"), in every language, and SHALL be indexable.

#### Scenario: Other platforms
- **WHEN** a visitor follows the "other platforms" link
- **THEN** the page lists the three platforms
