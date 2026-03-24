// db.js
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,       // from .env
  user: process.env.DB_USER,       // from .env
  password: process.env.DB_PASSWORD, // from .env
  database: process.env.DB_NAME,   // from .env
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;