# Design

- **Per-system flag**: `site.downloads.signed` becomes `{ macos, windows }` so Windows can be flipped later without touching the Mac. Download page reads `signed[os]`.
- **Assumption**: only the macOS build is signed (the request mentions macOS only); Windows keeps its SmartScreen steps.
- **Copy**: `unsigned` and the FAQ answer mention only Microsoft/Windows. The `macSteps` strings are deleted rather than left dead; they can be restored from git if a Mac build is ever unsigned again.
