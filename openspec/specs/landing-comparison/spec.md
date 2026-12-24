# landing-comparison Specification

## Purpose

Defines the comparison between Danamus and online analysis services on the landing page.

## Requirements

### Requirement: The comparison table shows Danamus against online analysis services
The landing page SHALL show a table comparing Danamus with "Servizi di analisi online" on: number and cost of analyses (unlimited and free vs paid per minute of video), upload time (none, the video stays on the device, vs uploading the whole video), where the analysis runs (on the device vs on the service's servers), waiting time (starts at once vs upload and queue first), and editor (built in, made for table tennis, vs generic or absent). The table SHALL NOT name other products or companies.

#### Scenario: Rows
- **WHEN** a visitor reads the comparison table
- **THEN** it has the rows analyses, upload, where the analysis runs, waiting and editor, with a column for Danamus and one for online services

#### Scenario: No names
- **WHEN** the table text is read
- **THEN** no other product or company is named

### Requirement: The comparison table is accessible and fits a phone
The comparison SHALL be a table with a caption and row headers, and SHALL fit a 390px wide viewport without horizontal scrolling.

#### Scenario: Phone
- **WHEN** the page is opened in a 390x844 viewport
- **THEN** the whole table is readable without scrolling sideways

### Requirement: The comparison highlights Danamus with verifiable claims
The table SHALL show the two sides face to face, with a "VS" mark and the Danamus side highlighted, and SHALL limit claims about online services to what is usually true of them (paid by minutes, upload needed, processed on servers), worded as usual practice, naming no company.

#### Scenario: Claims
- **WHEN** a visitor reads the online services column
- **THEN** it does not claim that they queue videos or lack an editor
