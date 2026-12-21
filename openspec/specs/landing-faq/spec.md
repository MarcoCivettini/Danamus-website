# landing-faq Specification

## Purpose

Defines the FAQ section of the landing page: which questions it answers and how the answers are shown.

## Requirements

### Requirement: The FAQ answers the common questions
The landing page SHALL have a FAQ section (anchor `#faq`) with questions and answers on: the price (free, unlimited analyses, Pro in arrivo), how long the analysis takes (on the device, depends on the device, indicative times), what to do when the app does not open the first time (the Windows warning of the unsigned beta; the Mac app is signed), and availability on iPhone and Android (iPhone in arrivo, Android planned after iPhone). The answers SHALL be consistent with the site configuration and the other sections.

#### Scenario: Questions present
- **WHEN** a visitor reads the FAQ
- **THEN** it has a question on the price, one on analysis time, one on the first launch (Windows warning only) and one on iPhone and Android

### Requirement: FAQ answers open without JavaScript
Each FAQ item SHALL be a disclosure (question as the control, answer hidden until opened) that works with the keyboard and without JavaScript.

#### Scenario: No JavaScript
- **WHEN** the page loads with JavaScript disabled and the visitor clicks a question
- **THEN** its answer is shown
