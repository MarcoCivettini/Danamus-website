# beta-downloads Specification

## Purpose

Defines how a visitor downloads the desktop beta from the site: one recommended installer for their system, the list of every version, stable download links that survive new releases, and help for the first launch.

## Requirements

### Requirement: The download button recommends the visitor's system
The download button SHALL recommend the installer that matches the visitor's operating system: "Scarica per Mac" (Apple silicon) on macOS and "Scarica per Windows" on Windows. On any other system (iPhone, iPad, Android, Linux, unknown) it SHALL show no recommendation and SHALL offer the full list of versions instead.

#### Scenario: Visitor on a Mac
- **WHEN** a visitor opens the page in Safari on macOS
- **THEN** the primary button reads "Scarica per Mac" and links to the Apple silicon installer

#### Scenario: Visitor on Windows
- **WHEN** a visitor opens the page in Edge on Windows
- **THEN** the primary button reads "Scarica per Windows" and links to the Windows installer

#### Scenario: Visitor on an iPhone
- **WHEN** a visitor opens the page on an iPhone
- **THEN** the page lists the Mac and Windows downloads without a recommended one, and iPhone reads "In arrivo"

### Requirement: Every version is reachable from a dropdown
Next to the primary button a dropdown SHALL list all desktop versions: "macOS (Apple silicon)" and "Windows". It SHALL open with a click or the keyboard, close with Escape or a click outside, and be announced as a menu to screen readers. Without JavaScript the links SHALL be visible as plain links. The site SHALL NOT offer or announce an Intel Mac version.

#### Scenario: Windows from a Mac
- **WHEN** a visitor on a Mac opens the dropdown and picks "Windows"
- **THEN** the Windows installer downloads

#### Scenario: Intel Mac
- **WHEN** the home page is searched for "Intel"
- **THEN** no download or "In arrivo" entry for Intel Macs is found

#### Scenario: Keyboard
- **WHEN** a keyboard user focuses the dropdown toggle and presses Enter, then Escape
- **THEN** the list opens, then closes with focus back on the toggle

#### Scenario: No JavaScript
- **WHEN** the page loads with JavaScript disabled
- **THEN** the download links are visible and work

### Requirement: Download links are stable across releases
Download buttons SHALL link to `/download/macos-arm64` and `/download/windows-x64` on the site, which SHALL redirect (HTTP 302) to the latest installers on `downloads.danamus.com`. Publishing a new app version SHALL NOT require a change to the site.

#### Scenario: Redirect
- **WHEN** a visitor requests `https://danamus.com/download/windows-x64`
- **THEN** the response is a 302 to `https://downloads.danamus.com/desktop/latest/Danamus-windows-x64-setup.exe`

### Requirement: First-launch help is shown while builds are unsigned
While the installers are not signed, clicking a download link SHALL start the download and open a dialog with the first-launch steps for that system: on macOS through System Settings → Privacy & Security → "Apri comunque", on Windows through "Ulteriori informazioni" → "Esegui comunque" on the SmartScreen warning. The dialog SHALL say that the warning appears because the beta is not yet signed, SHALL close with a button or Escape, and SHALL return focus to the link. The dialog SHALL be switched off from the site configuration once the builds are signed.

#### Scenario: Unsigned beta
- **WHEN** a visitor clicks "Scarica per Mac" while the builds are unsigned
- **THEN** the download starts and a dialog shows the macOS steps and says the warning comes from the beta not being signed yet

#### Scenario: Windows download
- **WHEN** a visitor picks "Windows" from the dropdown while the builds are unsigned
- **THEN** the download starts and the dialog shows the SmartScreen steps

#### Scenario: Signed builds
- **WHEN** the configuration marks the builds as signed
- **THEN** clicking a download link opens no dialog
