# app-feature-rules Specification

## Purpose

Publishing the signed rules file that installed apps read.

## Requirements

### Requirement: Signed public rules file

The site SHALL serve `/app/policy-v1.json` as `{payload, signature}`: the rules of `policy/rules.json` with their signing date, signed with Ed25519. The private key MUST only be in the signing secret and with the owner. `serial` MUST NOT decrease, and a limit SHALL be published at least 30 days before its `from` date.

#### Scenario: Beta
- **WHEN** the app reads the file during the beta
- **THEN** `rules` is empty

#### Scenario: Wrong secret
- **WHEN** the secret does not match `policy/public-keys.json`
- **THEN** nothing is published and an issue is opened

### Requirement: Signed again twice a month

A scheduled workflow SHALL sign the file again twice a month and open an issue when it fails.

#### Scenario: No change to the rules
- **WHEN** the schedule runs
- **THEN** the file is published with a new signing date
