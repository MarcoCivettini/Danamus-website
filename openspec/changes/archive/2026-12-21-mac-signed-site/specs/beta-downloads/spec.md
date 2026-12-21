## MODIFIED Requirements

### Requirement: First-launch help is shown while builds are unsigned
While the installer of a system is not signed, its download page SHALL start the download and show the first-launch steps for that system: on Windows through "Ulteriori informazioni" → "Esegui comunque" on the SmartScreen warning. The page SHALL say that the warning appears because the beta is not yet signed. The steps SHALL be switched off per system from the site configuration (`downloads.signed`) once that system's builds are signed. The macOS build is signed, so its download page SHALL show no first-launch steps.

#### Scenario: Signed macOS build
- **WHEN** a visitor clicks "Scarica per Mac"
- **THEN** the download starts and the page shows no first-launch warning or steps

#### Scenario: Unsigned Windows build
- **WHEN** a visitor picks "Windows" from the dropdown while the Windows installer is unsigned
- **THEN** the download starts and the page shows the SmartScreen steps and says the warning comes from the beta not being signed yet by Microsoft
