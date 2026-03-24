// // index.js
// import dotenv from "dotenv";
// import path from "path";
// dotenv.config({ path: path.resolve('./.env') });

// import express from "express";
// import cors from "cors";
// import authRoutes from "./routes/authRoutes.js";
// import db from "./db.js";

// const app = express();
// console.log('DB_USER:', process.env.DB_USER);
// console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
// console.log('DB_NAME:', process.env.DB_NAME);


// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api", authRoutes);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// // Test DB connection
// (async () => {
//   try {
//     await db.execute("SELECT 1");
//     console.log("✅ MySQL Connected");
//   } catch (err) {
//     console.error("❌ DB Error:", err);
//   }
// })();

import dotenv from "dotenv";
dotenv.config();
import mysql from "mysql2/promise";

console.log("DB_USER:", process.env.DB_USER);

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });
    console.log("✅ Connected!");
    await conn.end();
  } catch (err) {
    console.error(err);
  }
})();