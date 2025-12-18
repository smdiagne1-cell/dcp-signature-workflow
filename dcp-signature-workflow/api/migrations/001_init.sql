
-- Schéma initial (miroir des modèles Sequelize)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  display_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  aad_object_id TEXT UNIQUE
);

CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id UUID NOT NULL REFERENCES users(id),
  role_id INT NOT NULL REFERENCES roles(id),
  UNIQUE(user_id, role_id)
);

CREATE TABLE IF NOT EXISTS bundles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_name TEXT,
  invoice_number TEXT,
  amount NUMERIC(18,2),
  currency CHAR(3) DEFAULT 'XOF',
  sap_po TEXT,
  sap_grn TEXT,
  status TEXT NOT NULL DEFAULT 'DRAFT',
  created_by UUID
);

CREATE TABLE IF NOT EXISTS bundle_files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bundle_id UUID NOT NULL REFERENCES bundles(id),
  file_name TEXT,
  file_url TEXT,
  mime_type TEXT
);

CREATE TABLE IF NOT EXISTS approvals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bundle_id UUID NOT NULL REFERENCES bundles(id),
  step TEXT NOT NULL,
  actor_id UUID NOT NULL REFERENCES users(id),
  decision TEXT NOT NULL,
  comment TEXT
);

CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bundle_id UUID,
  event TEXT,
  payload JSONB
);

CREATE TABLE IF NOT EXISTS sla_rules (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE,
  value_hours INT,
  value_days INT
);

-- SLA par défaut
INSERT INTO sla_rules(key, value_hours, value_days) VALUES
  ('CHEF_COMPTABLE_REVIEW', 24, NULL),
  ('CFO_REVIEW', 24, NULL),
  ('CEO_REVIEW', 24, NULL),
  ('CI_TRANSMISSION', NULL, 5),
  ('REJECT_FIX', 48, NULL)
ON CONFLICT DO NOTHING;
