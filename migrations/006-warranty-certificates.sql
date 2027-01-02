CREATE TABLE IF NOT EXISTS warranty_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_no TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  property_address TEXT NOT NULL,
  city TEXT NOT NULL,
  service TEXT NOT NULL,
  system_used TEXT,
  area_sq_ft INTEGER CHECK (area_sq_ft IS NULL OR area_sq_ft > 0),
  start_date DATE NOT NULL,
  warranty_years INTEGER NOT NULL CHECK (warranty_years BETWEEN 1 AND 30),
  end_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  notes TEXT,
  issued_by TEXT,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS warranty_certificates_phone_idx ON warranty_certificates (phone);
CREATE INDEX IF NOT EXISTS warranty_certificates_created_idx ON warranty_certificates (created_at DESC);
