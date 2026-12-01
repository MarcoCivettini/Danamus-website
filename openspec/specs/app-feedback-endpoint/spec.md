# app-feedback-endpoint Specification

## Purpose

Receives anonymous session feedback sent by the Danamus app and keeps it in one database that the owner can read.

## Requirements

### Requirement: The endpoint stores valid feedback
`POST /api/feedback` SHALL accept a JSON body with `rating` (`good`, `fine` or `bad`), optional `text` (up to 1000 characters), `trigger` (`first_analysis`, `export` or `editing`), `version` (up to 32 characters) and `os` (`macos`, `windows`, `ios`, `android` or `linux`), save it with the receive time and answer 204.

#### Scenario: Valid feedback
- **WHEN** the app sends `{"rating":"bad","text":"il taglio salta un punto","trigger":"export","version":"0.2.0","os":"macos"}`
- **THEN** the answer is 204 and one row with those values and the time appears in the database

### Requirement: The endpoint rejects anything else
The endpoint SHALL answer 400 to a body that is not valid JSON, is larger than 4 KB, has unknown fields or values outside the allowed ones, and 405 to methods other than POST and OPTIONS, without saving anything.

#### Scenario: Unknown field
- **WHEN** a request adds `"email":"x@y.z"`
- **THEN** the answer is 400 and nothing is saved

### Requirement: The endpoint saves no identifying data
The endpoint SHALL NOT save the IP address, user agent, headers or any identifier, only the fields listed above and the receive time.

#### Scenario: Stored row
- **WHEN** the owner opens the table
- **THEN** each row has only id, created_at, rating, text, trigger, version and os

### Requirement: The endpoint answers the app's cross-origin requests
The endpoint SHALL answer CORS preflight and POST for the app's origins (`tauri://localhost`, `http://tauri.localhost`, `https://tauri.localhost`) and SHALL NOT allow other origins.

#### Scenario: Request from the app
- **WHEN** the app's webview sends the preflight and then the POST
- **THEN** both succeed with `Access-Control-Allow-Origin` set to the app's origin
