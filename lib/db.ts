import { DataTypes, Sequelize } from "sequelize";
// Pass pg explicitly: Sequelize's dynamic require cannot find it inside
// the Vercel serverless bundle ("Please install pg package manually").
// @ts-expect-error pg ships no TypeScript types; Sequelize only needs the module object.
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL;

const globalForSequelize = globalThis as typeof globalThis & {
  roofShieldSequelize?: Sequelize;
};

export const sequelize =
  globalForSequelize.roofShieldSequelize ??
  new Sequelize(databaseUrl || "postgres://postgres:postgres@localhost:5432/roofshield", {
    dialect: "postgres",
    dialectModule: pg as never,
    logging: false,
    pool: { max: 10, min: 0, acquire: 30_000, idle: 10_000 },
    dialectOptions: process.env.NODE_ENV === "production" ? { ssl: { require: true, rejectUnauthorized: false } } : undefined,
    hooks: { beforeConnect: () => {
      if (!databaseUrl && process.env.NODE_ENV === "production") throw new Error("DATABASE_URL is required in production.");
    } },
  });

if (process.env.NODE_ENV !== "production") {
  globalForSequelize.roofShieldSequelize = sequelize;
}

export const Enquiry = sequelize.define(
  "Enquiry",
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    reference: { type: DataTypes.STRING(32), allowNull: false, unique: true },
    fullName: { type: DataTypes.STRING(160), allowNull: false, field: "full_name" },
    phone: { type: DataTypes.STRING(24), allowNull: false },
    email: { type: DataTypes.STRING(254), allowNull: true },
    propertyType: { type: DataTypes.STRING(80), allowNull: false, field: "property_type" },
    service: { type: DataTypes.STRING(120), allowNull: false },
    location: { type: DataTypes.STRING(160), allowNull: false },
    areaSqFt: { type: DataTypes.INTEGER, allowNull: true, field: "area_sq_ft" },
    assignedTo: { type: DataTypes.UUID, allowNull: true, field: "assigned_to" },
    description: { type: DataTypes.TEXT, allowNull: false },
    source: { type: DataTypes.STRING(80), allowNull: false, defaultValue: "website" },
    landingPage: { type: DataTypes.STRING(500), allowNull: true, field: "landing_page" },
    status: { type: DataTypes.STRING(32), allowNull: false, defaultValue: "new" },
    priority: { type: DataTypes.STRING(16), allowNull: false, defaultValue: "normal" },
    outcome: { type: DataTypes.TEXT, allowNull: true },
    quotationAmount: { type: DataTypes.DECIMAL(12, 2), allowNull: true, field: "quotation_amount" },
    quoteDetails: { type: DataTypes.JSONB, allowNull: true, field: "quote_details" },
    duplicateOf: { type: DataTypes.UUID, allowNull: true, field: "duplicate_of" },
    deletedAt: { type: DataTypes.DATE, allowNull: true, field: "deleted_at" },
  },
  { tableName: "enquiries", underscored: true, timestamps: true, paranoid: true },
);

