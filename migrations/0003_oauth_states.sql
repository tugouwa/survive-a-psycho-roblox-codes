-- One row per outstanding Google sign-in start. The state binds to the
-- browser proof cookie (sp_oauth_browser), expires after 10 minutes, and is
-- consumed atomically (DELETE … RETURNING) by the first callback that
-- presents it — so a second start never overwrites an earlier attempt's
-- proof and a replayed callback finds nothing.
CREATE TABLE IF NOT EXISTS shipsite_oauth_states (
  state TEXT PRIMARY KEY,
  browser TEXT NOT NULL,
  return_to TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_oauth_states_created ON shipsite_oauth_states(created_at);
