'use strict';
/*
 * Create an admin login, or reset an admin's password, for the local server.
 * Run in a terminal (from the project folder):  node server/create-admin.js
 * It asks for a username and password; the password is hidden while you type and only its hash is saved.
 * Remove an admin:  node server/create-admin.js --remove <username>
 */
const readline = require('node:readline/promises');
const { hashPassword, passwordProblem } = require('./password');
const { openDb } = require('./db');

const db = openDb();

const USERNAME = /^[a-z0-9._-]{3,32}$/;

// Reads a line without showing what is typed.
function askHidden(question) {
  return new Promise(resolve => {
    const stdin = process.stdin;
    process.stdout.write(question);
    let value = '';
    const onData = chunk => {
      for (const c of String(chunk)) {
        if (c === '\r' || c === '\n') {
          stdin.setRawMode(false); stdin.pause(); stdin.removeListener('data', onData);
          process.stdout.write('\n');
          return resolve(value);
        }
        if (c === '\u0003') { process.stdout.write('\n'); process.exit(1); }       // Ctrl+C
        if (c === '\u007f' || c === '\b') value = value.slice(0, -1);              // Backspace
        else value += c;
      }
    };
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding('utf8'); stdin.on('data', onData);
  });
}

async function main() {
  if (process.argv[2] === '--remove') {
    const name = String(process.argv[3] || '').toLowerCase();
    const r = db.prepare('DELETE FROM admins WHERE username = ?').run(name);
    console.log(r.changes ? `Admin "${name}" removed (and signed out everywhere).` : `No admin called "${name}".`);
    return;
  }
  if (!process.stdin.isTTY) {
    console.error('Run this in a terminal (it needs to read your password without showing it).');
    process.exit(1);
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const username = (await rl.question('Admin username (3-32 characters: a-z, 0-9, . _ -): ')).trim().toLowerCase();
  if (!USERNAME.test(username)) { rl.close(); console.error('Invalid username.'); process.exit(1); }

  const existing = db.prepare('SELECT id FROM admins WHERE username = ?').get(username);
  if (existing) {
    const ans = (await rl.question(`"${username}" already exists. Reset its password? (yes/no): `)).trim().toLowerCase();
    if (ans !== 'yes') { rl.close(); console.log('Nothing changed.'); return; }
  }
  rl.close();

  const pw = await askHidden('Password (at least 12 characters, letters and numbers): ');
  const problem = passwordProblem(pw);
  if (problem) { console.error(problem); process.exit(1); }
  const again = await askHidden('Type the password again: ');
  if (again !== pw) { console.error('The two passwords do not match. Nothing changed.'); process.exit(1); }

  const hash = await hashPassword(pw);
  if (existing) {
    db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(hash, existing.id);
    db.prepare('DELETE FROM admin_sessions WHERE admin_id = ?').run(existing.id);   // sign out old sessions
    console.log(`Password for "${username}" changed. Old sign-ins were ended.`);
  } else {
    db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run(username, hash);
    console.log(`Admin "${username}" created. Start the server and open /admin.html to sign in.`);
  }
}

main().catch(err => { console.error(err.message); process.exit(1); });
