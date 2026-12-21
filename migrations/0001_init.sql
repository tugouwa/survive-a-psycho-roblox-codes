-- The site's own tables (backend contract, data_stores): the contact inbox,
-- the Google sign-in sessions, and the aggregate events store the kit posts to.
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (id TEXT PRIMARY KEY, kind TEXT NOT NULL, name TEXT, email TEXT, message TEXT NOT NULL, ip_hash TEXT, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_contact_created ON shipsite_contact_messages(created_at);
CREATE TABLE IF NOT EXISTS shipsite_sessions (id TEXT PRIMARY KEY, google_sub TEXT NOT NULL, email TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON shipsite_sessions(expires_at);
CREATE TABLE IF NOT EXISTS shipsite_events (id TEXT PRIMARY KEY, name TEXT NOT NULL, path TEXT NOT NULL, props TEXT NOT NULL, occurred_at INTEGER NOT NULL, sid TEXT NOT NULL DEFAULT '');
CREATE INDEX IF NOT EXISTS idx_events_occurred ON shipsite_events(occurred_at);
