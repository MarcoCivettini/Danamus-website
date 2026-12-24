## MODIFIED Requirements

### Requirement: The download button recommends the visitor's system
On macOS and Windows the button SHALL name that system and start its download through `/download/<id>/`, and SHALL NOT suggest other platforms beyond one link to `/download/`. On an unknown system or without JavaScript it SHALL link to `/download/`. On phones and tablets it SHALL offer to send the site link to a computer (share sheet, or copy to clipboard), collecting no data.

#### Scenario: Windows visitor
- **WHEN** a visitor on Windows presses the button
- **THEN** the Windows download starts and no other platform is offered next to the button except one link

#### Scenario: Phone visitor
- **WHEN** a visitor on a phone presses the button
- **THEN** the share sheet opens, or the link is copied and the button confirms it

## REMOVED Requirements

### Requirement: Every version is reachable from a dropdown
**Reason**: replaced by the `/download/` page.
**Migration**: the single "other platforms" link.

## ADDED Requirements

### Requirement: A page lists every platform
`/download/` SHALL list macOS (Apple silicon), Windows and iPhone ("In arrivo"), in every language, and SHALL be indexable.

#### Scenario: Other platforms
- **WHEN** a visitor follows the "other platforms" link
- **THEN** the page lists the three platforms
