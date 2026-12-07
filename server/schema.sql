-- भूगोल अध्ययन — usage tracking schema
-- Written for SQLite (used for local testing). It is plain SQL, so the same tables
-- move to PostgreSQL/MySQL later with small type changes (TEXT ids → UUID, datetime('now') → now()).
-- All times are stored in UTC.

-- One row per person who filled the first-visit form.
CREATE TABLE IF NOT EXISTS users (
  id            TEXT    PRIMARY KEY,                -- random UUID, also kept in the browser's localStorage
  name          TEXT    NOT NULL CHECK (length(name)    BETWEEN 2 AND 80),
  college       TEXT    NOT NULL CHECK (length(college) BETWEEN 2 AND 150),
  consent_at    TEXT    NOT NULL,                   -- when the person ticked the consent box
  created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
  last_seen_at  TEXT,
  visit_count   INTEGER NOT NULL DEFAULT 0
);

-- One row per visit (one per browser tab session, not per page click).
-- Deliberately stores no IP address and no device details.
CREATE TABLE IF NOT EXISTS visits (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  visited_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_visits_user ON visits(user_id);
CREATE INDEX IF NOT EXISTS idx_visits_time ON visits(visited_at);

-- Daily summary: how many visits and how many different people each day.
CREATE VIEW IF NOT EXISTS daily_usage AS
  SELECT date(visited_at)        AS day,
         COUNT(*)                AS visits,
         COUNT(DISTINCT user_id) AS active_users
  FROM visits
  GROUP BY date(visited_at);

-- Admin logins. Nobody is built in: create one with  node server/create-admin.js
-- Only a scrypt hash of the password is stored, never the password itself.
CREATE TABLE IF NOT EXISTS admins (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  username       TEXT    NOT NULL UNIQUE CHECK (length(username) BETWEEN 3 AND 32),
  password_hash  TEXT    NOT NULL,
  created_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Signed-in admin browsers. Only a SHA-256 hash of each session token is stored.
CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash  TEXT    PRIMARY KEY,
  admin_id    INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  expires_at  TEXT    NOT NULL
);

-- Useful report queries (run them in any SQLite viewer):
--   SELECT * FROM daily_usage ORDER BY day DESC;
--   SELECT college, COUNT(*) AS users FROM users GROUP BY college ORDER BY users DESC;
--   SELECT name, college, visit_count, last_seen_at FROM users ORDER BY visit_count DESC;
--   SELECT COUNT(*) FROM users WHERE created_at >= date('now', '-7 days');   -- new this week
