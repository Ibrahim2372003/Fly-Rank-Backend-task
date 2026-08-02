// const Database = require("better-sqlite3");

// let db;

// try {
//   db = new Database("tasks.db");

//   db.exec(`
//     CREATE TABLE IF NOT EXISTS tasks (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       title TEXT NOT NULL,
//       done INTEGER NOT NULL DEFAULT 0
//     );
//   `);

//   const count = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();

//   if (count.count === 0) {
//     const insert = db.prepare(
//       "INSERT INTO tasks (title, done) VALUES (?, ?)"
//     );

//     insert.run("Learn SQL", 0);
//     insert.run("Build API", 0);
//     insert.run("Ship project", 0);
//   }
// } catch (error) {
//   console.error("Database initialization failed:", error);
//   process.exit(1);
// }

// module.exports = db;

require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;