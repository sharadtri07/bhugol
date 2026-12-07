'use strict';
// Opens the local database, upgrades older layouts, and applies schema.sql.
// Used by server.js, create-admin.js and stats.js so they always agree on the tables.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.join(__dirname, 'data');
// BHUGOL_DB_FILE lets tests use a copy instead of the real database.
const DB_FILE = process.env.BHUGOL_DB_FILE || path.join(DATA_DIR, 'bhugol.db');

function openDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_FILE);
  db.exec('PRAGMA journal_mode = WAL;');
  removeEmailColumn(db);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  return db;
}

// Upgrade: email is no longer collected. Rebuild the users table without it, keeping every
// person's id, name, college and visit history. The stored emails are deleted.
// (SQLite's recommended way: foreign keys off, copy into a new table, swap, check, foreign keys on.)
function removeEmailColumn(db) {
  const cols = db.prepare("SELECT name FROM pragma_table_info('users')").all().map(c => c.name);
  if (!cols.includes('email')) return;
  db.exec('PRAGMA foreign_keys = OFF;');
  db.exec('BEGIN');
  try {
    db.exec(`
      CREATE TABLE users_v2 (
        id            TEXT    PRIMARY KEY,
        name          TEXT    NOT NULL CHECK (length(name)    BETWEEN 2 AND 80),
        college       TEXT    NOT NULL CHECK (length(college) BETWEEN 2 AND 150),
        consent_at    TEXT    NOT NULL,
        created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
        last_seen_at  TEXT,
        visit_count   INTEGER NOT NULL DEFAULT 0
      );
      INSERT INTO users_v2 (id, name, college, consent_at, created_at, last_seen_at, visit_count)
        SELECT id, name, college, consent_at, created_at, last_seen_at, visit_count FROM users;
      DROP TABLE users;
      ALTER TABLE users_v2 RENAME TO users;
    `);
    const broken = db.prepare('PRAGMA foreign_key_check').all();
    if (broken.length) throw new Error('foreign key check failed during upgrade');
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  db.exec('VACUUM');   // also clears the deleted emails out of the file itself
  console.log('Database upgraded: email removed from all sign-ups.');
}

module.exports = { openDb, DB_FILE };
