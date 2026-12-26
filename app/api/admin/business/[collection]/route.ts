import { hash } from "bcryptjs";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { recordAudit, requirePermission } from "@/lib/admin-auth";

const resources = {
  quotations: { permission: "finance", table: "quotations", fields: ["enquiry_id", "customer_name", "customer_phone", "customer_email", "site_address", "area_sq_ft", "material", "material_rate", "labour_rate", "gst_rate", "discount_amount", "valid_until", "notes", "status"] },
  invoices: { permission: "finance", table: "invoices", fields: ["quotation_id", "customer_name", "customer_phone", "issue_date", "due_date", "amount", "warranty_years", "status", "notes"] },
  payments: { permission: "finance", table: "payments", fields: ["invoice_id", "amount", "method", "reference", "paid_at", "notes"] },
  inventory: { permission: "inventory", table: "inventory_items", fields: ["name", "category", "unit", "stock_quantity", "reorder_level", "unit_cost", "supplier"] },
  movements: { permission: "inventory", table: "inventory_movements", fields: ["item_id", "project_id", "movement_type", "quantity", "unit_cost", "movement_date", "supplier", "reference", "notes"] },
  reviews: { permission: "reviews", table: "reviews", fields: ["customer_name", "customer_phone", "rating", "feedback", "source", "status", "testimonial", "requested_at", "received_at"] },
  expenses: { permission: "reports", table: "business_expenses", fields: ["description", "category", "amount", "expense_date", "vendor", "notes"] },
} as const;
type Resource = keyof typeof resources;
const isResource = (value: string): value is Resource => value in resources;
const clean = (body: Record<string, unknown>, fields: readonly string[]) => Object.fromEntries(fields.filter((field) => body[field] !== undefined && body[field] !== "").map((field) => [field, body[field]]));
const fail = (message: string, status = 400) => Response.json({ message }, { status });

export async function GET(request: Request, context: RouteContext<"/api/admin/business/[collection]">) {
  const { collection } = await context.params;
  if (isResource(collection)) {
    const access = await requirePermission(`${resources[collection].permission}:read`);
    if (access.response) return access.response;
    if (collection === "quotations") return Response.json({ records: await sequelize.query("SELECT q.*, (SELECT string_agg(i.invoice_number, ', ' ORDER BY i.created_at DESC) FROM invoices i WHERE i.quotation_id=q.id) AS invoice_number, EXISTS(SELECT 1 FROM invoices i WHERE i.quotation_id=q.id AND i.status <> 'cancelled') AS has_active_invoice FROM quotations q ORDER BY q.created_at DESC LIMIT 500", { type: QueryTypes.SELECT }) });
    if (collection === "invoices") return Response.json({ records: await sequelize.query("SELECT i.*, q.material, q.area_sq_ft, q.site_address, COALESCE(json_agg(json_build_object('id',p.id,'amount',p.amount,'method',p.method,'reference',p.reference,'paid_at',p.paid_at) ORDER BY p.paid_at DESC) FILTER (WHERE p.id IS NOT NULL),'[]') AS payments, max(p.paid_at) AS last_payment_at FROM invoices i LEFT JOIN quotations q ON q.id=i.quotation_id LEFT JOIN payments p ON p.invoice_id=i.id GROUP BY i.id,q.id ORDER BY i.created_at DESC LIMIT 500", { type: QueryTypes.SELECT }) });
    if (collection === "inventory") return Response.json({ records: await sequelize.query("SELECT i.*, COALESCE(sum(m.quantity) FILTER (WHERE m.movement_type='usage'),0) AS total_used FROM inventory_items i LEFT JOIN inventory_movements m ON m.item_id=i.id GROUP BY i.id ORDER BY i.name", { type: QueryTypes.SELECT }) });
    if (collection === "movements") return Response.json({ records: await sequelize.query("SELECT m.*, i.name AS item_name, p.title AS project_title FROM inventory_movements m JOIN inventory_items i ON i.id=m.item_id LEFT JOIN projects p ON p.id=m.project_id ORDER BY m.movement_date DESC,m.created_at DESC LIMIT 500", { type: QueryTypes.SELECT }) });
    const table = resources[collection].table;
    const order = collection === "expenses" ? "expense_date" : "created_at";
    return Response.json({ records: await sequelize.query(`SELECT * FROM ${table} ORDER BY ${order} DESC LIMIT 500`, { type: QueryTypes.SELECT }) });
  }

  if (collection === "reports") {
    const access = await requirePermission("reports:read"); if (access.response) return access.response;
    const monthly = await sequelize.query(`WITH months AS (SELECT generate_series(date_trunc('month',current_date)-interval '11 months',date_trunc('month',current_date),interval '1 month') AS month), sales AS (SELECT date_trunc('month',paid_at) month,sum(amount) total FROM payments WHERE paid_at >= date_trunc('month',current_date)-interval '11 months' GROUP BY 1), costs AS (SELECT date_trunc('month',cost_date) month,sum(total) total FROM (SELECT expense_date AS cost_date,amount AS total FROM business_expenses UNION ALL SELECT movement_date,quantity*unit_cost FROM inventory_movements WHERE movement_type='purchase') all_costs WHERE cost_date >= date_trunc('month',current_date)-interval '11 months' GROUP BY 1), leads AS (SELECT date_trunc('month',created_at) month,count(*) total,count(*) FILTER(WHERE status='won') won FROM enquiries WHERE deleted_at IS NULL AND created_at >= date_trunc('month',current_date)-interval '11 months' GROUP BY 1) SELECT to_char(months.month,'Mon YYYY') AS month,coalesce(sales.total,0) AS sales,coalesce(costs.total,0) AS expenses,coalesce(sales.total,0)-coalesce(costs.total,0) AS profit_estimate,coalesce(leads.total,0) AS leads,coalesce(leads.won,0) AS won_leads FROM months LEFT JOIN sales USING(month) LEFT JOIN costs USING(month) LEFT JOIN leads USING(month) ORDER BY months.month`, { type: QueryTypes.SELECT });
    const summary = await sequelize.query("SELECT COALESCE((SELECT sum(amount) FROM payments WHERE paid_at >= date_trunc('month',now())),0) AS sales, (COALESCE((SELECT sum(amount) FROM business_expenses WHERE expense_date >= date_trunc('month',now())),0)+COALESCE((SELECT sum(quantity*unit_cost) FROM inventory_movements WHERE movement_type='purchase' AND movement_date >= date_trunc('month',now())),0)) AS expenses, (SELECT count(*) FROM enquiries WHERE deleted_at IS NULL AND created_at >= date_trunc('month',now())) AS leads, (SELECT count(*) FROM enquiries WHERE deleted_at IS NULL AND status='won' AND created_at >= date_trunc('month',now())) AS won_leads", { type: QueryTypes.SELECT });
    return Response.json({ monthly, summary: summary[0] });
  }
  if (collection === "notifications") {
    const access = await requirePermission("notifications:read"); if (access.response) return access.response;
    const records = await sequelize.query(`SELECT id,'new_enquiry' AS type,full_name AS title,'New enquiry '||reference AS detail,created_at AS due_at FROM enquiries WHERE status IN ('new','contact_pending') AND deleted_at IS NULL AND created_at >= now()-interval '7 days' UNION ALL SELECT id,'follow_up' AS type,'Follow-up' AS title,note AS detail,due_at FROM follow_ups WHERE completed_at IS NULL AND due_at <= now()+interval '7 days' UNION ALL SELECT id,'site_visit' AS type,title AS title,'Upcoming site inspection' AS detail,site_visit_date::timestamptz AS due_at FROM projects WHERE site_visit_date BETWEEN current_date AND current_date+7 AND status NOT IN ('completed','cancelled') UNION ALL SELECT id,'pending_payment' AS type,customer_name AS title,'Invoice '||invoice_number||' has balance ₹'||(amount-paid_amount)::text AS detail,due_date::timestamptz AS due_at FROM invoices WHERE amount>paid_amount AND status NOT IN ('cancelled','paid') ORDER BY due_at ASC NULLS LAST LIMIT 100`, { type: QueryTypes.SELECT });
    return Response.json({ records });
  }
  if (collection === "settings") {
    const access = await requirePermission("settings:read"); if (access.response) return access.response;
    return Response.json({ records: await sequelize.query("SELECT key,value,updated_at FROM site_settings ORDER BY key", { type: QueryTypes.SELECT }) });
  }
  if (collection === "audit") {
    const access = await requirePermission("security:read"); if (access.response) return access.response;
    return Response.json({ records: await sequelize.query("SELECT a.*,u.name AS user_name FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.created_at DESC LIMIT 300", { type: QueryTypes.SELECT }) });
  }
  if (collection === "accounts") {
    const access = await requirePermission("security:read"); if (access.response) return access.response;
    const [accounts, roles] = await Promise.all([
      sequelize.query("SELECT u.id,u.name,u.email,u.active,u.last_login_at,u.created_at,r.id AS role_id,r.name AS role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.deleted_at IS NULL ORDER BY u.name", { type: QueryTypes.SELECT }),
      sequelize.query("SELECT id,name,permissions FROM roles ORDER BY name", { type: QueryTypes.SELECT }),
    ]);
    return Response.json({ records: accounts, roles });
  }
  if (collection === "roles") {
    const access = await requirePermission("security:read"); if (access.response) return access.response;
    return Response.json({ records: await sequelize.query("SELECT id,name,permissions FROM roles ORDER BY name", { type: QueryTypes.SELECT }) });
  }
  if (collection === "projects") {
    const access = await requirePermission("projects:read"); if (access.response) return access.response;
    return Response.json({ records: await sequelize.query("SELECT id,title,location,status FROM projects WHERE deleted_at IS NULL ORDER BY title", { type: QueryTypes.SELECT }) });
  }
  return fail("Unknown business resource.", 404);
}

export async function POST(request: Request, context: RouteContext<"/api/admin/business/[collection]">) {
  const { collection } = await context.params;
  const body = await request.json() as Record<string, unknown>;
  if (collection === "settings") {
    const access = await requirePermission("settings:write"); if (access.response) return access.response;
    if (typeof body.key !== "string" || !/^[a-z][a-z0-9_-]{1,99}$/.test(body.key)) return fail("Enter a valid setting key.");
    await sequelize.query("INSERT INTO site_settings(key,value) VALUES (:key,CAST(:value AS jsonb)) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()", { replacements: { key: body.key, value: JSON.stringify(body.value ?? {}) } });
    await recordAudit(access.identity!.id, "setting.updated", "site_setting", null, { key: body.key, value: body.value });
    return Response.json({ ok: true });
  }
  if (collection === "accounts") {
    const access = await requirePermission("security:write"); if (access.response) return access.response;
    if (typeof body.name !== "string" || !body.name.trim() || typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || typeof body.password !== "string" || body.password.length < 12 || typeof body.role_id !== "string") return fail("Enter a name, valid email, role, and password with at least 12 characters.");
    try {
      const chosenRole = await sequelize.query("SELECT name FROM roles WHERE id=:id", { replacements: { id: body.role_id }, type: QueryTypes.SELECT }) as { name: string }[];
      if (!chosenRole[0] || chosenRole[0].name === "super_admin") return fail("Choose a valid non-super-admin role.");
      const passwordHash = await hash(body.password, 12);
      const rows = await sequelize.query("INSERT INTO users(name,email,password_hash,role_id) VALUES (:name,:email,:passwordHash,:roleId) RETURNING id,name,email,active,created_at", { replacements: { name: body.name.trim(), email: body.email.trim().toLowerCase(), passwordHash, roleId: body.role_id }, type: QueryTypes.SELECT });
      await recordAudit(access.identity!.id, "admin.created", "user", String((rows[0] as { id: string }).id), { email: body.email, role_id: body.role_id });
      return Response.json({ record: rows[0] }, { status: 201 });
    } catch { return fail("Could not create the account. The email may already be in use."); }
  }
  if (collection === "roles") {
    const access = await requirePermission("security:write"); if (access.response) return access.response;
    const allowedPermissions = ["enquiries:read", "enquiries:write", "enquiries:assigned:read", "enquiries:assigned:write", "content:write", "analytics:read", "employees:read", "employees:write", "projects:read", "projects:write", "finance:read", "finance:write", "inventory:read", "inventory:write", "reviews:read", "reviews:write", "reports:read", "reports:write", "notifications:read", "settings:read", "settings:write", "security:read", "security:write"];
    if (typeof body.id !== "string" || !Array.isArray(body.permissions) || !body.permissions.every((value) => typeof value === "string" && allowedPermissions.includes(value))) return fail("Choose permissions from the allowed list. The wildcard permission is reserved for super admins.");
    const selectedRole = await sequelize.query("SELECT name FROM roles WHERE id=:id", { replacements: { id: body.id }, type: QueryTypes.SELECT }) as { name: string }[];
    if (!selectedRole[0] || selectedRole[0].name === "super_admin") return fail("The super admin role is protected.", 403);
    await sequelize.query("UPDATE roles SET permissions=CAST(:permissions AS jsonb),updated_at=now() WHERE id=:id", { replacements: { id: body.id, permissions: JSON.stringify(body.permissions) } });
    await recordAudit(access.identity!.id, "role.permissions.updated", "role", body.id, { permissions: body.permissions });
    return Response.json({ ok: true });
  }
  if (!isResource(collection)) return fail("Unknown business resource.", 404);
  const access = await requirePermission(`${resources[collection].permission}:write`); if (access.response) return access.response;
  const values = clean(body, resources[collection].fields);
  if (collection === "quotations") {
    const area = Number(values.area_sq_ft), materials = Number(values.material_rate || 0), labour = Number(values.labour_rate || 0), discount = Number(values.discount_amount || 0), gstRate = Number(values.gst_rate ?? 18);
    if (!Number.isFinite(area) || area <= 0 || typeof values.customer_name !== "string" || typeof values.material !== "string") return fail("Customer, material, and a positive area are required.");
    const subtotal = Math.max(0, area * (materials + labour) - discount), gst = Math.round(subtotal * gstRate) / 100, total = subtotal + gst;
    Object.assign(values, { reference: `QT-${Date.now().toString().slice(-8)}`, subtotal, gst_amount: gst, total, created_by: access.identity!.id });
  } else if (collection === "invoices") {
    if (!Number.isFinite(Number(values.amount)) || Number(values.amount) < 0) return fail("Invoice amount must be zero or more.");
    const warrantyYears = values.warranty_years === undefined ? 0 : Number(values.warranty_years);
    if (!Number.isInteger(warrantyYears) || warrantyYears < 0 || warrantyYears > 30) return fail("Enter a warranty period from 0 to 30 years.");
    values.warranty_years = warrantyYears;
    Object.assign(values, { invoice_number: `INV-${Date.now().toString().slice(-8)}` });
  } else if (collection === "reviews") {
    if (values.testimonial === "true") values.testimonial = true;
    if (values.testimonial === "false") values.testimonial = false;
  }
  if (!Object.keys(values).length) return fail("Provide fields to save.");
  const keys = Object.keys(values);
  try {
    const inserted = await sequelize.transaction(async (transaction) => {
      if (collection === "invoices" && values.quotation_id) {
        const quotation = await sequelize.query("SELECT id FROM quotations WHERE id=:id FOR UPDATE", { replacements: { id: values.quotation_id }, type: QueryTypes.SELECT, transaction });
        if (!quotation.length) throw new Error("QUOTATION_NOT_FOUND");
        const existingInvoice = await sequelize.query("SELECT id FROM invoices WHERE quotation_id=:id AND status <> 'cancelled' LIMIT 1", { replacements: { id: values.quotation_id }, type: QueryTypes.SELECT, transaction });
        if (existingInvoice.length) throw new Error("QUOTATION_ALREADY_INVOICED");
      }
      if (collection === "payments") {
        const amount = Number(values.amount);
        const invoiceRows = await sequelize.query("SELECT amount,paid_amount FROM invoices WHERE id=:id FOR UPDATE", { replacements: { id: values.invoice_id }, type: QueryTypes.SELECT, transaction }) as { amount: string; paid_amount: string }[];
        if (!invoiceRows[0] || amount <= 0 || amount > Number(invoiceRows[0].amount) - Number(invoiceRows[0].paid_amount)) throw new Error("PAYMENT_LIMIT");
        values.recorded_by = access.identity!.id;
        await sequelize.query("INSERT INTO payments(invoice_id,amount,method,reference,paid_at,notes,recorded_by) VALUES (:invoice_id,:amount,:method,:reference,COALESCE(CAST(:paid_at AS timestamptz),now()),:notes,:recorded_by)", { replacements: { invoice_id: values.invoice_id, amount, method: values.method || "bank_transfer", reference: values.reference || "", paid_at: values.paid_at || null, notes: values.notes || "", recorded_by: values.recorded_by }, transaction });
        const paid = Number(invoiceRows[0].paid_amount) + amount;
        await sequelize.query("UPDATE invoices SET paid_amount=:paid,status=CASE WHEN :paid >= amount THEN 'paid' ELSE 'partially_paid' END,updated_at=now() WHERE id=:id", { replacements: { paid, id: values.invoice_id }, transaction });
        const rows = await sequelize.query("SELECT * FROM payments WHERE invoice_id=:id ORDER BY created_at DESC LIMIT 1", { replacements: { id: values.invoice_id }, type: QueryTypes.SELECT, transaction });
        return rows[0];
      }
      if (collection === "movements") {
        const kind = values.movement_type;
        const factor = kind === "usage" ? -1 : 1;
        const items = await sequelize.query("UPDATE inventory_items SET stock_quantity=stock_quantity + (:quantity * :factor),updated_at=now() WHERE id=:id AND stock_quantity + (:quantity * :factor) >= 0 RETURNING id", { replacements: { id: values.item_id, quantity: values.quantity, factor }, type: QueryTypes.SELECT, transaction });
        if (!items.length) throw new Error("INSUFFICIENT_STOCK");
        values.created_by = access.identity!.id;
      }
      const insertValues = { ...values };
      if (collection === "expenses") insertValues.created_by = access.identity!.id;
      const insertKeys = Object.keys(insertValues);
      const rows = await sequelize.query(`INSERT INTO ${resources[collection].table} (${insertKeys.join(",")}) VALUES (${insertKeys.map((key) => `:${key}`).join(",")}) RETURNING *`, { replacements: insertValues, type: QueryTypes.SELECT, transaction });
      return rows[0];
    });
    await recordAudit(access.identity!.id, `${collection}.created`, resources[collection].table, String((inserted as { id?: string })?.id || "00000000-0000-0000-0000-000000000000"), values);
    return Response.json({ record: inserted }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "PAYMENT_LIMIT") return fail("Payment exceeds the remaining invoice balance.");
    if (error instanceof Error && error.message === "INSUFFICIENT_STOCK") return fail("This usage would reduce stock below zero.");
    if (error instanceof Error && error.message === "QUOTATION_NOT_FOUND") return fail("The selected quotation no longer exists.");
    if (error instanceof Error && error.message === "QUOTATION_ALREADY_INVOICED") return fail("This quotation already has an active invoice. Cancel that invoice before creating a replacement.");
    return fail("Could not save this record. Check the required fields and try again.");
  }
}

export async function PATCH(request: Request, context: RouteContext<"/api/admin/business/[collection]">) {
  const { collection } = await context.params;
  const body = await request.json() as Record<string, unknown>;
  if (collection === "accounts") {
    const access = await requirePermission("security:write"); if (access.response) return access.response;
    if (typeof body.id !== "string") return fail("Account id is required.");
    if (body.id === access.identity!.id && (body.active === false || typeof body.role_id === "string")) return fail("You cannot disable or change the role of your own account.", 403);
    const targetAccount = await sequelize.query("SELECT r.name AS role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.id=:id AND u.deleted_at IS NULL", { replacements: { id: body.id }, type: QueryTypes.SELECT }) as { role: string }[];
    if (!targetAccount[0]) return fail("Account not found.", 404);
    if (targetAccount[0].role === "super_admin") return fail("Super admin accounts are protected.", 403);
    if (typeof body.role_id === "string") {
      const chosenRole = await sequelize.query("SELECT name FROM roles WHERE id=:id", { replacements: { id: body.role_id }, type: QueryTypes.SELECT }) as { name: string }[];
      if (!chosenRole[0] || chosenRole[0].name === "super_admin") return fail("Choose a valid non-super-admin role.");
    }
    const rows = await sequelize.query("UPDATE users SET name=COALESCE(:name,name),active=COALESCE(:active,active),role_id=COALESCE(:role_id,role_id),updated_at=now() WHERE id=:id AND deleted_at IS NULL RETURNING id,name,email,active", { replacements: { id: body.id, name: typeof body.name === "string" ? body.name : null, active: typeof body.active === "boolean" ? body.active : null, role_id: typeof body.role_id === "string" ? body.role_id : null }, type: QueryTypes.SELECT });
    if (!rows.length) return fail("Account not found.", 404);
    await recordAudit(access.identity!.id, "admin.updated", "user", body.id, { name: body.name, active: body.active, role_id: body.role_id });
    return Response.json({ record: rows[0] });
  }
  if (!isResource(collection) || !["quotations", "invoices", "inventory", "reviews"].includes(collection)) return fail("This resource cannot be edited here.", 404);
  const access = await requirePermission(`${resources[collection].permission}:write`); if (access.response) return access.response;
  if (typeof body.id !== "string") return fail("Record id is required.");
  const values = clean(body, resources[collection].fields);
  if (collection === "quotations") {
    const existing = await sequelize.query("SELECT area_sq_ft,material_rate,labour_rate,gst_rate,discount_amount FROM quotations WHERE id=:id", { replacements: { id: body.id }, type: QueryTypes.SELECT }) as Record<string, number | string>[];
    const current = existing[0]; if (!current) return fail("Quotation not found.", 404);
    const combined = { ...current, ...values };
    const subtotal = Math.max(0, Number(combined.area_sq_ft) * (Number(combined.material_rate) + Number(combined.labour_rate)) - Number(combined.discount_amount));
    Object.assign(values, { subtotal, gst_amount: Math.round(subtotal * Number(combined.gst_rate)) / 100, total: subtotal + Math.round(subtotal * Number(combined.gst_rate)) / 100 });
  } else if (collection === "invoices") {
    if (values.warranty_years !== undefined) {
      const warrantyYears = Number(values.warranty_years);
      if (!Number.isInteger(warrantyYears) || warrantyYears < 0 || warrantyYears > 30) return fail("Enter a warranty period from 0 to 30 years.");
      values.warranty_years = warrantyYears;
    }
    if (values.status !== undefined) {
      const current = await sequelize.query("SELECT status,paid_amount FROM invoices WHERE id=:id", { replacements: { id: body.id }, type: QueryTypes.SELECT }) as { status: string; paid_amount: string }[];
      if (!current[0]) return fail("Invoice not found.", 404);
      if (values.status !== current[0].status && values.status !== "cancelled") return fail("Invoice payment status is managed by the payment ledger.");
      if (values.status === "cancelled" && current[0].status !== "cancelled" && Number(current[0].paid_amount) > 0) return fail("An invoice with recorded payments cannot be cancelled. Resolve its payments first.");
    }
  }
  const keys = Object.keys(values); if (!keys.length) return fail("Provide fields to update.");
  const touch = ["quotations", "invoices", "inventory_items", "reviews"].includes(resources[collection].table) ? ",updated_at=now()" : "";
  const rows = await sequelize.query(`UPDATE ${resources[collection].table} SET ${keys.map((key) => `${key}=:${key}`).join(",")}${touch} WHERE id=:id RETURNING *`, { replacements: { ...values, id: body.id }, type: QueryTypes.SELECT });
  if (rows[0]) await recordAudit(access.identity!.id, `${collection}.updated`, resources[collection].table, body.id, values);
  return rows[0] ? Response.json({ record: rows[0] }) : fail("Record not found.", 404);
}

export async function DELETE(request: Request, context: RouteContext<"/api/admin/business/[collection]">) {
  const { collection } = await context.params;
  if (!isResource(collection)) return fail("This resource cannot be deleted here.", 404);
  const access = await requirePermission(`${resources[collection].permission}:write`); if (access.response) return access.response;
  if (!["reviews", "inventory"].includes(collection)) return fail("Records in this section are retained for audit history.", 403);
  const id = new URL(request.url).searchParams.get("id"); if (!id) return fail("Record id is required.");
  await sequelize.query(`DELETE FROM ${resources[collection].table} WHERE id=:id`, { replacements: { id }, type: QueryTypes.DELETE });
  await recordAudit(access.identity!.id, "record.deleted", resources[collection].table, id, {});
  return Response.json({ ok: true });
}
