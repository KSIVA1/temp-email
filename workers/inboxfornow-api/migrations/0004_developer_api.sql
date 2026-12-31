-- Keys are stored only as a SHA-256 hash. No account, email or IP is attached.
CREATE TABLE IF NOT EXISTS api_keys (
  id TEXT PRIMARY KEY,
  key_hash TEXT NOT NULL UNIQUE,
  allowed_senders TEXT NOT NULL DEFAULT '[]',
  created_day TEXT NOT NULL,
  last_used_day TEXT NOT NULL
);

-- key_id '*' holds the total across all keys, for the global daily cap.
CREATE TABLE IF NOT EXISTS api_usage (
  key_id TEXT NOT NULL,
  day TEXT NOT NULL,
  inboxes INTEGER NOT NULL DEFAULT 0,
  messages INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (key_id, day)
);

-- A null key_id is a consumer inbox. The two kinds never share a domain pool.
ALTER TABLE domains ADD COLUMN pool TEXT NOT NULL DEFAULT 'consumer' CHECK (pool IN ('consumer', 'api'));
ALTER TABLE inboxes ADD COLUMN key_id TEXT;
ALTER TABLE inboxes ADD COLUMN refused_sender TEXT;
ALTER TABLE inboxes ADD COLUMN refused_reason TEXT;
ALTER TABLE messages ADD COLUMN body_text TEXT;
ALTER TABLE messages ADD COLUMN links TEXT;

CREATE INDEX IF NOT EXISTS idx_inboxes_key ON inboxes(key_id, expires_at) WHERE key_id IS NOT NULL;
