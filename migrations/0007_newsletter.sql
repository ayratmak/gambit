-- The Opening Move newsletter (27 Nov 2026): double opt-in. status pending -> confirmed, or unsubscribed.
CREATE TABLE IF NOT EXISTS newsletter (
  email TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'pending',
  confirm_token TEXT NOT NULL UNIQUE,
  unsub_token TEXT NOT NULL UNIQUE,
  source TEXT,
  created_at TEXT NOT NULL,
  confirm_sent_at TEXT,
  confirmed_at TEXT,
  unsubscribed_at TEXT
);
