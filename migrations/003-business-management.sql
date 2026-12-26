UPDATE roles SET permissions = (SELECT jsonb_agg(DISTINCT permission) FROM jsonb_array_elements_text(roles.permissions || '["finance:read","finance:write","inventory:read","inventory:write","reviews:read","reviews:write","reports:read","reports:write","notifications:read","settings:read","settings:write","security:read","security:write"]'::jsonb) AS permissions(permission)) WHERE name IN ('admin','sales_manager');

CREATE TABLE IF NOT EXISTS quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), reference VARCHAR(32) NOT NULL UNIQUE,
  enquiry_id UUID REFERENCES enquiries(id) ON DELETE SET NULL, customer_name VARCHAR(160) NOT NULL,
  customer_phone VARCHAR(24) NOT NULL DEFAULT '', customer_email VARCHAR(254), site_address TEXT NOT NULL DEFAULT '',
  area_sq_ft NUMERIC(10,2) NOT NULL CHECK(area_sq_ft > 0), material VARCHAR(160) NOT NULL,
  material_rate NUMERIC(12,2) NOT NULL DEFAULT 0, labour_rate NUMERIC(12,2) NOT NULL DEFAULT 0,
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 18, discount_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  subtotal NUMERIC(12,2) NOT NULL, gst_amount NUMERIC(12,2) NOT NULL, total NUMERIC(12,2) NOT NULL,
  valid_until DATE, notes TEXT NOT NULL DEFAULT '', status VARCHAR(16) NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','sent','accepted','rejected','expired')),
  created_by UUID REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), invoice_number VARCHAR(32) NOT NULL UNIQUE,
  quotation_id UUID REFERENCES quotations(id) ON DELETE SET NULL, customer_name VARCHAR(160) NOT NULL,
  customer_phone VARCHAR(24) NOT NULL DEFAULT '', issue_date DATE NOT NULL DEFAULT CURRENT_DATE, due_date DATE,
  amount NUMERIC(12,2) NOT NULL CHECK(amount >= 0), paid_amount NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK(paid_amount >= 0),
  status VARCHAR(16) NOT NULL DEFAULT 'unpaid' CHECK(status IN ('unpaid','partially_paid','paid','overdue','cancelled')),
  notes TEXT NOT NULL DEFAULT '', created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  amount NUMERIC(12,2) NOT NULL CHECK(amount > 0), method VARCHAR(32) NOT NULL DEFAULT 'bank_transfer',
  reference VARCHAR(100) NOT NULL DEFAULT '', paid_at TIMESTAMPTZ NOT NULL DEFAULT now(), notes TEXT NOT NULL DEFAULT '',
  recorded_by UUID REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name VARCHAR(160) NOT NULL UNIQUE, category VARCHAR(100) NOT NULL DEFAULT 'Waterproofing chemical',
  unit VARCHAR(24) NOT NULL DEFAULT 'kg', stock_quantity NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK(stock_quantity >= 0),
  reorder_level NUMERIC(12,2) NOT NULL DEFAULT 0, unit_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
  supplier VARCHAR(160) NOT NULL DEFAULT '', updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS inventory_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), item_id UUID NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL, movement_type VARCHAR(16) NOT NULL CHECK(movement_type IN ('purchase','usage','adjustment')),
  quantity NUMERIC(12,2) NOT NULL CHECK(quantity > 0), unit_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
  movement_date DATE NOT NULL DEFAULT CURRENT_DATE, supplier VARCHAR(160) NOT NULL DEFAULT '', reference VARCHAR(100) NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '', created_by UUID REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), customer_name VARCHAR(160) NOT NULL, customer_phone VARCHAR(24) NOT NULL DEFAULT '',
  rating SMALLINT CHECK(rating BETWEEN 1 AND 5), feedback TEXT NOT NULL DEFAULT '', source VARCHAR(40) NOT NULL DEFAULT 'direct',
  status VARCHAR(20) NOT NULL DEFAULT 'received' CHECK(status IN ('requested','received','published','hidden')),
  testimonial BOOLEAN NOT NULL DEFAULT false, requested_at DATE, received_at DATE, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS business_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), description VARCHAR(240) NOT NULL, category VARCHAR(100) NOT NULL DEFAULT 'General',
  amount NUMERIC(12,2) NOT NULL CHECK(amount >= 0), expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
  vendor VARCHAR(160) NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quotes_created_idx ON quotations(created_at DESC);
CREATE INDEX IF NOT EXISTS invoices_due_idx ON invoices(due_date) WHERE status IN ('unpaid','partially_paid','overdue');
CREATE INDEX IF NOT EXISTS payments_invoice_idx ON payments(invoice_id, paid_at DESC);
CREATE INDEX IF NOT EXISTS inventory_movements_item_idx ON inventory_movements(item_id, movement_date DESC);
CREATE INDEX IF NOT EXISTS expenses_date_idx ON business_expenses(expense_date DESC);
