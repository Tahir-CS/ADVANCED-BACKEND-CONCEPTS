const pool = require('./db');

const sql = `
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    level INTEGER DEFAULT 1
  );
`;

pool.query(sql)
  .then(() => {
    console.log("✅ Table 'users' created successfully!");
    pool.end(); // Close connection
  })
  .catch((err) => {
    console.error("❌ Error creating table:", err);
  });

  // Run this once to reset the table for Auth
const pool = require('./db');
const sqlfor-emailpassword-table = `
  DROP TABLE IF EXISTS users;
  CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    level INTEGER DEFAULT 1
  );
`;
pool.query(sql).then(() => console.log("Table Reset")).catch(console.log);