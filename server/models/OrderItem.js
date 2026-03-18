const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'juresto.db'));

// Create tables on first run
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT    NOT NULL UNIQUE,
    email    TEXT    NOT NULL UNIQUE,
    password TEXT    NOT NULL,
    created_at TEXT  NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id  TEXT    NOT NULL,
    item_name TEXT    NOT NULL,
    quantity  INTEGER NOT NULL,
    price     REAL    NOT NULL,
    date_order TEXT   NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_order_id ON order_items(order_id);
  CREATE INDEX IF NOT EXISTS idx_date ON order_items(date_order);
`);

// Migrate: add user_id column if it doesn't exist yet
const cols = db.pragma('table_info(order_items)').map((c) => c.name);
if (!cols.includes('user_id')) {
  db.exec('ALTER TABLE order_items ADD COLUMN user_id INTEGER NOT NULL DEFAULT 0;');
  db.exec('CREATE INDEX IF NOT EXISTS idx_user ON order_items(user_id);');
}

module.exports = db;
