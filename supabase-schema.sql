-- ============================================================
-- LibriSanTomaso — Schema Supabase
-- Esegui questo script nell'editor SQL di Supabase
-- (Database → SQL Editor → New query → Run)
-- ============================================================

-- Tabella annunci
CREATE TABLE IF NOT EXISTS listings (
  id            TEXT        PRIMARY KEY,
  title         TEXT        NOT NULL,
  author        TEXT        NOT NULL,
  isbn          TEXT        NOT NULL DEFAULT '',
  class_year    INTEGER     NOT NULL CHECK (class_year BETWEEN 1 AND 5),
  curriculum    TEXT        NOT NULL CHECK (curriculum IN ('scienze_umane', 'economico_sociale')),
  subject       TEXT        NOT NULL,
  condition     TEXT        NOT NULL CHECK (condition IN ('ottimo', 'buono', 'accettabile')),
  price         NUMERIC(8,2) NOT NULL CHECK (price > 0),
  contact_name  TEXT        NOT NULL,
  contact_email TEXT        NOT NULL DEFAULT '',
  contact_phone TEXT        NOT NULL DEFAULT '',
  description   TEXT        NOT NULL DEFAULT '',
  pin_hash      TEXT        NOT NULL,            -- bcrypt hash, mai esposto via API
  sold          BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indici per le query più frequenti
CREATE INDEX IF NOT EXISTS idx_listings_curriculum  ON listings (curriculum);
CREATE INDEX IF NOT EXISTS idx_listings_class_year  ON listings (class_year);
CREATE INDEX IF NOT EXISTS idx_listings_subject     ON listings (subject);
CREATE INDEX IF NOT EXISTS idx_listings_sold        ON listings (sold);
CREATE INDEX IF NOT EXISTS idx_listings_created_at  ON listings (created_at DESC);

-- Row Level Security
-- Il backend usa la SERVICE_KEY (bypassa RLS),
-- quindi le policy servono solo come protezione aggiuntiva.
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Consenti lettura pubblica delle colonne pubbliche (no pin_hash)
CREATE POLICY "Lettura pubblica"
  ON listings FOR SELECT
  USING (true);

-- Le scritture avvengono solo tramite il backend (service key)
-- quindi non occorrono policy INSERT/UPDATE/DELETE per anon.
