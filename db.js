const Database = require("better-sqlite3");

const db = new Database("stylelane.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        size TEXT,
        color TEXT,
        price REAL,
        quantity INTEGER DEFAULT 0
    )
`).run();

console.log("StyleLane SQLite Database Connected!");

module.exports = db;