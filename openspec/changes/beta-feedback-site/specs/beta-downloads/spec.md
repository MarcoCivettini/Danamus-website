## MODIFIED Requirements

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
