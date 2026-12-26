const { Sequelize } = require("sequelize");
require("./load-env.cjs");

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const retentionDays = Math.max(30, Math.min(730, Number(process.env.ANALYTICS_RETENTION_DAYS) || 180));
  const db = new Sequelize(process.env.DATABASE_URL, { dialect: "postgres", logging: false });
  try {
    await db.authenticate();
    await db.transaction(async (transaction) => {
      await db.query("DELETE FROM page_view_events WHERE created_at < now() - (:days * interval '1 day')", { replacements: { days: retentionDays }, transaction });
      await db.query("DELETE FROM conversion_events WHERE created_at < now() - (:days * interval '1 day')", { replacements: { days: retentionDays }, transaction });
      await db.query("DELETE FROM analytics_sessions WHERE last_seen_at < now() - (:days * interval '1 day')", { replacements: { days: retentionDays }, transaction });
    });
    console.log(`Purged analytics older than ${retentionDays} days.`);
  } finally { await db.close(); }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
