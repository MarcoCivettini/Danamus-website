## MODIFIED Requirements

### Requirement: Legal pages show unfilled controller details as placeholders
The controller's name, contact email, optional postal address, optional VAT number and the last update date SHALL come from one site configuration. Until they are filled in, they SHALL appear on the page as visible placeholders in square brackets, and the pages SHALL show a notice that the text is a draft. An optional field left empty SHALL be omitted from the pages.

#### Scenario: Details not yet provided
- **WHEN** the configuration still holds placeholder values
- **THEN** the legal pages show the bracketed placeholders and a draft notice

#### Scenario: Details provided
- **WHEN** the controller details are set in the configuration and the draft flag is cleared
- **THEN** the legal pages show the real details and no draft notice, without changes to the page code

#### Scenario: No postal address
- **WHEN** the address and the VAT number are empty and the other details are set
- **THEN** the legal pages show the controller's name and email with no empty separators, and the public deployment does not report them as missing
