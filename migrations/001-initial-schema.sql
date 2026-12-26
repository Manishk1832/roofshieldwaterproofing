CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name VARCHAR(40) NOT NULL UNIQUE,
  permissions JSONB NOT NULL DEFAULT '[]', created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), role_id UUID NOT NULL REFERENCES roles(id),
  name VARCHAR(160) NOT NULL, email VARCHAR(254) NOT NULL UNIQUE, password_hash TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true, last_login_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), deleted_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), reference VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL, phone VARCHAR(24) NOT NULL, email VARCHAR(254), property_type VARCHAR(80) NOT NULL,
  service VARCHAR(120) NOT NULL, location VARCHAR(160) NOT NULL, area_sq_ft INTEGER CHECK (area_sq_ft IS NULL OR area_sq_ft > 0),
  description TEXT NOT NULL, source VARCHAR(80) NOT NULL DEFAULT 'website', landing_page VARCHAR(500),
  assigned_to UUID REFERENCES users(id) ON DELETE SET NULL, status VARCHAR(32) NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','inspection_scheduled','quotation_sent','negotiation','won','lost','spam')),
  priority VARCHAR(16) NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high','urgent')),
  quotation_amount NUMERIC(12,2), outcome TEXT, duplicate_of UUID REFERENCES enquiries(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), deleted_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS enquiry_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL, type VARCHAR(40) NOT NULL, body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  assigned_to UUID REFERENCES users(id) ON DELETE SET NULL, due_at TIMESTAMPTZ NOT NULL, note TEXT NOT NULL,
  completed_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS blog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name VARCHAR(120) NOT NULL, slug VARCHAR(140) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES users(id) ON DELETE SET NULL, title VARCHAR(240) NOT NULL, slug VARCHAR(260) NOT NULL UNIQUE,
  excerpt TEXT, content TEXT NOT NULL DEFAULT '', featured_image TEXT, image_alt TEXT, seo_title VARCHAR(240), meta_description VARCHAR(320),
  canonical_url TEXT, og_image TEXT, faq_schema JSONB NOT NULL DEFAULT '[]', status VARCHAR(16) NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  scheduled_at TIMESTAMPTZ, published_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), deleted_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS blog_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name VARCHAR(80) NOT NULL UNIQUE, slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS blog_tag_mappings (
  blog_id UUID NOT NULL REFERENCES blogs(id) ON DELETE CASCADE, tag_id UUID NOT NULL REFERENCES blog_tags(id) ON DELETE CASCADE,
  PRIMARY KEY(blog_id, tag_id)
);
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), title VARCHAR(160) NOT NULL, slug VARCHAR(180) NOT NULL UNIQUE,
  summary TEXT NOT NULL DEFAULT '', symptoms JSONB NOT NULL DEFAULT '[]', causes JSONB NOT NULL DEFAULT '[]', inspection TEXT NOT NULL DEFAULT '',
  treatment TEXT NOT NULL DEFAULT '', materials JSONB NOT NULL DEFAULT '[]', faqs JSONB NOT NULL DEFAULT '[]', image TEXT,
  seo_title VARCHAR(240), meta_description VARCHAR(320), sort_order INTEGER NOT NULL DEFAULT 0, published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), title VARCHAR(200) NOT NULL, location VARCHAR(160) NOT NULL,
  service_id UUID REFERENCES services(id) ON DELETE SET NULL, problem TEXT NOT NULL DEFAULT '', treatment TEXT NOT NULL DEFAULT '',
  completed_at DATE, published BOOLEAN NOT NULL DEFAULT false, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), deleted_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL, alt_text VARCHAR(240) NOT NULL DEFAULT '', phase VARCHAR(8) NOT NULL CHECK(phase IN ('before','after')),
  sort_order INTEGER NOT NULL DEFAULT 0, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS location_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), name VARCHAR(160) NOT NULL, slug VARCHAR(180) NOT NULL UNIQUE,
  content TEXT NOT NULL DEFAULT '', service_slugs JSONB NOT NULL DEFAULT '[]', faqs JSONB NOT NULL DEFAULT '[]',
  seo_title VARCHAR(240), meta_description VARCHAR(320), published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS analytics_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), visitor_hash CHAR(64) NOT NULL, first_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(), consented BOOLEAN NOT NULL DEFAULT false
);
CREATE UNIQUE INDEX IF NOT EXISTS analytics_sessions_visitor_unique_idx ON analytics_sessions(visitor_hash);
CREATE TABLE IF NOT EXISTS page_view_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), session_id UUID REFERENCES analytics_sessions(id) ON DELETE SET NULL,
  path VARCHAR(500) NOT NULL, referrer_host VARCHAR(255), source VARCHAR(100), medium VARCHAR(100), campaign VARCHAR(160),
  device_category VARCHAR(20), browser_category VARCHAR(40), created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS conversion_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), session_id UUID REFERENCES analytics_sessions(id) ON DELETE SET NULL,
  event_type VARCHAR(40) NOT NULL, path VARCHAR(500), created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS site_settings (
  key VARCHAR(100) PRIMARY KEY, value JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), url TEXT NOT NULL, storage_key TEXT NOT NULL UNIQUE,
  mime_type VARCHAR(100) NOT NULL, size_bytes BIGINT NOT NULL, alt_text VARCHAR(240), uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(120) NOT NULL, entity_type VARCHAR(80) NOT NULL, entity_id UUID, changes JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS enquiries_status_created_idx ON enquiries(status, created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS enquiries_phone_idx ON enquiries(phone);
CREATE INDEX IF NOT EXISTS enquiries_service_location_idx ON enquiries(service, location);
CREATE INDEX IF NOT EXISTS enquiries_assignee_idx ON enquiries(assigned_to, status);
CREATE INDEX IF NOT EXISTS activities_enquiry_created_idx ON enquiry_activities(enquiry_id, created_at DESC);
CREATE INDEX IF NOT EXISTS follow_ups_due_idx ON follow_ups(due_at) WHERE completed_at IS NULL;
CREATE INDEX IF NOT EXISTS blogs_status_published_idx ON blogs(status, published_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_view_events(created_at DESC);
CREATE INDEX IF NOT EXISTS page_views_path_idx ON page_view_events(path, created_at DESC);
CREATE INDEX IF NOT EXISTS conversions_created_idx ON conversion_events(created_at DESC);
CREATE INDEX IF NOT EXISTS audit_entity_idx ON audit_logs(entity_type, entity_id, created_at DESC);
