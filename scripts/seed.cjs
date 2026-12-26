const { Sequelize } = require("sequelize");
const bcrypt = require("bcryptjs");
require("./load-env.cjs");

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const setupIssues = [];
  try {
    const databaseUrl = new URL(process.env.DATABASE_URL);
    if (!databaseUrl.username || !databaseUrl.password || !databaseUrl.hostname || databaseUrl.pathname.length < 2) setupIssues.push("DATABASE_URL must include a username, password, host, and database name.");
  } catch { setupIssues.push("DATABASE_URL must be a valid PostgreSQL connection URL."); }
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (Boolean(email) !== Boolean(password)) setupIssues.push("Set both ADMIN_EMAIL and ADMIN_PASSWORD to create the initial admin.");
  if (password && password.length < 12) setupIssues.push("ADMIN_PASSWORD must be at least 12 characters.");
  if (!process.env.ADMIN_JWT_SECRET || process.env.ADMIN_JWT_SECRET.length < 32) setupIssues.push("ADMIN_JWT_SECRET must be at least 32 characters.");
  if (setupIssues.length) throw new Error(setupIssues.join(" "));
  const db = new Sequelize(process.env.DATABASE_URL, { dialect: "postgres", logging: false });
  try {
    await db.authenticate();
    const roles = [
      ["super_admin", ["*"]], ["admin", ["enquiries:read", "enquiries:write", "content:write", "analytics:read", "employees:read", "employees:write", "projects:read", "projects:write", "finance:read", "finance:write", "inventory:read", "inventory:write", "reviews:read", "reviews:write", "reports:read", "reports:write", "notifications:read", "settings:read", "settings:write", "security:read", "security:write"]],
      ["sales_manager", ["enquiries:read", "enquiries:write", "analytics:read", "employees:read", "employees:write", "projects:read", "projects:write", "finance:read", "finance:write", "inventory:read", "inventory:write", "reviews:read", "reviews:write", "reports:read", "reports:write", "notifications:read"]],
      ["sales_executive", ["enquiries:assigned:read", "enquiries:assigned:write"]],
      ["content_editor", ["content:write"]],
    ];
    for (const [name, permissions] of roles) {
      await db.query("INSERT INTO roles(name, permissions) VALUES (:name, CAST(:permissions AS jsonb)) ON CONFLICT(name) DO UPDATE SET permissions=CASE WHEN roles.name='super_admin' THEN EXCLUDED.permissions ELSE (SELECT jsonb_agg(DISTINCT permission) FROM jsonb_array_elements_text(roles.permissions || EXCLUDED.permissions) AS p(permission)) END", { replacements: { name, permissions: JSON.stringify(permissions) } });
    }
    if (email && password) {
      const hash = await bcrypt.hash(password, 12);
      await db.query("INSERT INTO users(name,email,password_hash,role_id) SELECT :name,:email,:hash,id FROM roles WHERE name='super_admin' ON CONFLICT(email) DO NOTHING", {
        replacements: { name: process.env.ADMIN_NAME || "RoofShield Admin", email, hash },
      });
    }
    await db.query("INSERT INTO site_settings(key,value) VALUES ('company', CAST(:value AS jsonb)) ON CONFLICT(key) DO NOTHING", {
      replacements: { value: JSON.stringify({ name: "RoofShield Waterproofing Solutions", phone: "8799761140", whatsapp: "918799761140" }) },
    });
    console.log(email ? "Base roles, settings, and initial admin are ready." : "Base roles and settings are ready. Set ADMIN_EMAIL and ADMIN_PASSWORD to create the initial admin.");
  } finally { await db.close(); }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
