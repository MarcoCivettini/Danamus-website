## ADDED Requirements

### Requirement: The default language version is English for search engines
The `x-default` alternate of every indexed page SHALL point to the English version.

#### Scenario: Unsupported language
- **WHEN** a search engine reads the alternates of a page
- **THEN** `x-default` is the `/en/` URL
