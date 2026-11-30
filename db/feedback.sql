-- App feedback table (app-feedback-endpoint). Run once in the Console of the
-- D1 database `danamus-feedback`. No IP address, user agent or identifier is stored.
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  rating TEXT NOT NULL CHECK (rating IN ('good', 'fine', 'bad')),
  text TEXT CHECK (text IS NULL OR length(text) <= 1000),
  trigger TEXT NOT NULL CHECK (trigger IN ('first_analysis', 'export', 'editing')),
  version TEXT NOT NULL CHECK (length(version) <= 32),
  os TEXT NOT NULL CHECK (os IN ('macos', 'windows', 'ios', 'android', 'linux'))
);
