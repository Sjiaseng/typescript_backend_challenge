import "dotenv/config";
import { Pool } from "pg";

// establish connection to PostgreSQL database. (declared in .env section)
const databaseHost = process.env.DB_HOST || "localhost";
const databasePort = parseInt(process.env.DB_PORT || "5432", 10);
const databaseUser = process.env.DB_USER || "postgres";
const databasePassword = process.env.DB_PASSWORD || "";
const databaseName = process.env.DB_NAME || "";

export const pool = new Pool({
  host: databaseHost,
  port: databasePort,
  user: databaseUser,
  password: databasePassword,
  database: databaseName,
});

// default function to initialize the database schema. (Potentially uses ORM or any SQL files but I expect raw SQL here for demo)
export async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS resources (
      resource_id SERIAL PRIMARY KEY,
      resource_name TEXT NOT NULL,
      resource_description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}
