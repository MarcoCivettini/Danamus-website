## MODIFIED Requirements

### Requirement: Motion is subtle and tied to scrolling
Motion SHALL be limited to micro-interactions on controls, the hero cut, and light movement of media while scrolling. Text and content SHALL NOT fade or blur in. Scrolling SHALL be native.

#### Scenario: Scrolling
- **WHEN** a visitor scrolls the page
- **THEN** all text is already fully visible as it enters the view

### Requirement: The site uses the app's colour palette
The site SHALL use the app's dark or light palette according to the system colour scheme, with the matching logo files. Video surfaces and device frames stay dark.

#### Scenario: Light system
- **WHEN** the system uses the light scheme
- **THEN** the page is light and text meets contrast minimums

## REMOVED Requirements

### Requirement: A green glow follows the pointer behind the content
**Reason**: decorative effect removed.
**Migration**: none.
