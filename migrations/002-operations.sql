ALTER TABLE roles ADD COLUMN IF NOT EXISTS permissions JSONB NOT NULL DEFAULT '[]';
UPDATE roles SET permissions = (SELECT jsonb_agg(DISTINCT permission) FROM jsonb_array_elements_text(roles.permissions || '["employees:read","employees:write","projects:read","projects:write"]'::jsonb) AS permissions(permission)) WHERE name IN ('admin','sales_manager');

CREATE TABLE IF NOT EXISTS employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(160) NOT NULL,
  email VARCHAR(254) UNIQUE,
  phone VARCHAR(24) NOT NULL,
  role VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL DEFAULT 'Field Operations',
  employment_status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (employment_status IN ('active','on_leave','inactive')),
  joined_on DATE,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS employee_attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  attendance_date DATE NOT NULL DEFAULT CURRENT_DATE, check_in TIME, check_out TIME,
  status VARCHAR(16) NOT NULL DEFAULT 'present' CHECK(status IN ('present','absent','late','half_day','site_visit')),
  note TEXT NOT NULL DEFAULT '', created_at TIMESTAMPTZ NOT NULL DEFAULT now(), UNIQUE(employee_id, attendance_date)
);
CREATE TABLE IF NOT EXISTS employee_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL, details TEXT NOT NULL DEFAULT '', due_date DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'todo' CHECK(status IN ('todo','in_progress','completed','blocked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS employee_leaves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  start_date DATE NOT NULL, end_date DATE NOT NULL, leave_type VARCHAR(40) NOT NULL DEFAULT 'casual',
  reason TEXT NOT NULL DEFAULT '', status VARCHAR(16) NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), CHECK(end_date >= start_date)
);
CREATE TABLE IF NOT EXISTS employee_work_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  report_date DATE NOT NULL DEFAULT CURRENT_DATE, summary TEXT NOT NULL, hours NUMERIC(4,1),
  project_name VARCHAR(200) NOT NULL DEFAULT '', created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE projects ADD COLUMN IF NOT EXISTS status VARCHAR(24) NOT NULL DEFAULT 'planned';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS start_date DATE;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS site_visit_date DATE;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS progress INTEGER NOT NULL DEFAULT 0 CHECK(progress BETWEEN 0 AND 100);
ALTER TABLE projects ADD COLUMN IF NOT EXISTS notes TEXT NOT NULL DEFAULT '';
CREATE TABLE IF NOT EXISTS project_team (
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY(project_id, employee_id)
);
CREATE TABLE IF NOT EXISTS project_site_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  visit_date DATE NOT NULL, visited_by UUID REFERENCES employees(id) ON DELETE SET NULL,
  findings TEXT NOT NULL DEFAULT '', next_steps TEXT NOT NULL DEFAULT '', created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS project_progress_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(), project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL, caption VARCHAR(240) NOT NULL DEFAULT '', taken_at DATE NOT NULL DEFAULT CURRENT_DATE,
  uploaded_by UUID REFERENCES employees(id) ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
