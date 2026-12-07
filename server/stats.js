'use strict';
/*
 * Usage numbers from the local database, printed in the terminal.
 * Run (from the project folder):  node server/stats.js    (from inside server/:  node stats.js)
 * Reads server/data/bhugol.db directly on this computer; nothing is sent over the network.
 * For the full list of students, sign in at /admin.html.
 */
const fs = require('node:fs');
const { openDb, DB_FILE } = require('./db');

if (!fs.existsSync(DB_FILE)) {
  console.log('No database yet. Start the server once (node server/server.js) and sign up on the website.');
  process.exit(0);
}
const db = openDb();

const t = db.prepare('SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM visits) AS visits').get();
console.log(`\nTotal students signed up: ${t.users}`);
console.log(`Total visits:             ${t.visits}\n`);

console.log('Last 14 days (UTC):');
console.table(db.prepare('SELECT day, visits, active_users FROM daily_usage ORDER BY day DESC LIMIT 14').all());

console.log('Students per college:');
console.table(db.prepare('SELECT college, COUNT(*) AS students FROM users GROUP BY college ORDER BY students DESC').all());
