-- Rate-limit keys used to contain raw visitor IP addresses. Keys are now an
-- HMAC of the address under a random salt that is replaced daily and purged.
DELETE FROM rate_limits;

CREATE TABLE IF NOT EXISTS rate_limit_salts (
  day TEXT PRIMARY KEY,
  salt TEXT NOT NULL
);

-- Daily totals only: no address, sender or message content.
CREATE TABLE IF NOT EXISTS mail_daily (
  day TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('delivered', 'expired_address', 'unknown_address')),
  count INTEGER NOT NULL,
  PRIMARY KEY (day, outcome)
);
