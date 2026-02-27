// lib/db.ts
import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: "#wealth314$",
  database: process.env.DB_NAME || "training",
  port: Number(process.env.DB_PORT) || 3306, // Changed from DB_POST to DB_PORT
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
