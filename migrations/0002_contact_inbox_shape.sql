-- The owner's Studio inbox reads shipsite_contact_messages and only
-- understands rows of (id "msg_"+16hex, path, payload JSON, created_at ISO
-- TEXT); rows in the earlier local shape (cm_ id, one column per field, ms
-- epoch) never reach the inbox. Rebuild the table in the inbox shape,
-- carrying the existing messages over, and move rate limiting to its own
-- table so the messages table stays exactly the inbox shape.
CREATE TABLE shipsite_contact_messages_new (
  id TEXT PRIMARY KEY,
  path TEXT,
  payload TEXT,
  created_at TEXT
);
INSERT INTO shipsite_contact_messages_new (id, path, payload, created_at)
SELECT
  'msg_' || lower(hex(randomblob(8))),
  '/contact/',
  json_object('kind', kind, 'name', coalesce(name, ''), 'email', coalesce(email, ''), 'message', message),
  strftime('%Y-%m-%dT%H:%M:%fZ', created_at / 1000, 'unixepoch')
FROM shipsite_contact_messages;
DROP TABLE shipsite_contact_messages;
ALTER TABLE shipsite_contact_messages_new RENAME TO shipsite_contact_messages;
CREATE TABLE shipsite_contact_rate (
  ip_hash TEXT,
  created_at INTEGER
);
CREATE INDEX idx_contact_rate_ip ON shipsite_contact_rate (ip_hash, created_at);
