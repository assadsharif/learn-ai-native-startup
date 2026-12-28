-- Run as toolkit_owner, the role that owns the table (scripts/setup-db.mjs does it).
CREATE TABLE notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id text NOT NULL CHECK (company_id <> ''),
  body text NOT NULL
);

-- Turn the wall on. Without this, policies are ignored.
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Hold the table's own owner to it too. Without this, the owner sees every row.
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- USING decides which rows can be read. WITH CHECK decides which rows can be written.
-- current_setting(..., true) gives NULL or '' when no company is set, and neither
-- equals any company_id, so a forgotten company shows nothing instead of everything.
CREATE POLICY one_company ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

-- The Worker's role reads and adds notes. It owns nothing and can't bypass the policy.
GRANT SELECT, INSERT ON notes TO toolkit_worker;
