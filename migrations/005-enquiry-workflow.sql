ALTER TABLE enquiries DROP CONSTRAINT IF EXISTS enquiries_status_check;
ALTER TABLE enquiries ADD CONSTRAINT enquiries_status_check CHECK (status IN ('new','contact_pending','contacted','inspection_scheduled','quotation_requested','quotation_sent','negotiation','approved','rejected','won','lost','spam'));
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS project_id UUID REFERENCES projects(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS enquiry_quote_counters (
  quote_year INTEGER PRIMARY KEY,
  last_number INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS enquiry_quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  reference VARCHAR(40) NOT NULL UNIQUE,
  version INTEGER NOT NULL,
  document_token VARCHAR(64) NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  items JSONB NOT NULL,
  subtotal NUMERIC(12,2) NOT NULL,
  tax_percent NUMERIC(5,2) NOT NULL DEFAULT 0,
  tax_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  total NUMERIC(12,2) NOT NULL,
  valid_until DATE NOT NULL,
  terms TEXT NOT NULL DEFAULT '',
  status VARCHAR(16) NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','sent','accepted','rejected','expired')),
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(enquiry_id, version)
);

CREATE TABLE IF NOT EXISTS enquiry_communications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  quotation_id UUID REFERENCES enquiry_quotations(id) ON DELETE SET NULL,
  channel VARCHAR(16) NOT NULL CHECK(channel IN ('email','whatsapp')),
  purpose VARCHAR(32) NOT NULL,
  recipient VARCHAR(254) NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL CHECK(status IN ('sent','failed','not_configured','prepared')),
  provider_id VARCHAR(200),
  detail TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS enquiry_quotes_created_idx ON enquiry_quotations(enquiry_id, version DESC);
CREATE INDEX IF NOT EXISTS enquiry_followups_open_idx ON follow_ups(enquiry_id, due_at) WHERE completed_at IS NULL;
CREATE INDEX IF NOT EXISTS enquiry_communications_created_idx ON enquiry_communications(enquiry_id, created_at DESC);
