const { Sequelize } = require("sequelize");
const fs = require("node:fs/promises");
const path = require("node:path");
require("./load-env.cjs");

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const db = new Sequelize(process.env.DATABASE_URL, { dialect: "postgres", logging: false });
  try {
    await db.authenticate();
    await db.query("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())");
    const directory = path.join(__dirname, "..", "migrations");
    const files = (await fs.readdir(directory)).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files) {
      const [applied] = await db.query("SELECT name FROM schema_migrations WHERE name = :name", { replacements: { name: file } });
      if (applied.length) continue;
      const sql = await fs.readFile(path.join(directory, file), "utf8");
      await db.transaction(async (transaction) => {
        for (const statement of sql.split(";").map((part) => part.trim()).filter(Boolean)) {
          await db.query(statement, { transaction });
        }
        await db.query("INSERT INTO schema_migrations(name) VALUES (:name)", { replacements: { name: file }, transaction });
      });
      console.log(`Applied ${file}`);
    }
  } finally {
    await db.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
