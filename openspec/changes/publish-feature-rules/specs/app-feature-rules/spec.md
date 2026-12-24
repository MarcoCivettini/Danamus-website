## ADDED Requirements

### Requirement: Public rules file

The site SHALL serve `/app/policy-v1.json` with `schema`, `serial`, `leaseDays` and `rules`. `serial` MUST NOT decrease, and a limit SHALL be published at least 30 days before its `from` date.

#### Scenario: Beta
- **WHEN** the app reads the file during the beta
- **THEN** `rules` is empty
