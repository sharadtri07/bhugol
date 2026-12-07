'use strict';
/*
 * Local test server for भूगोल अध्ययन.
 * - Serves the static site from the project folder.
 * - Adds a tiny API that records first-visit sign-ups and visits in SQLite.
 *
 * Run:  node server/server.js        (Node 22.5+; uses the built-in node:sqlite, no npm install)
 * Open: http://127.0.0.1:8080
 *
 * Settings: put them in server/.env (copy server/.env.example), or set them in the terminal.
 *   PORT         default 8080
 *   HOST         default 127.0.0.1 (only this computer can reach it)
 *
 * Who can see student data: only a signed-in admin (/api/admin/data). No other route returns it.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { verifyPassword } = require('./password');
const { openDb, DB_FILE } = require('./db');

// Read server/.env if it exists (built into Node 20.12+, no package needed).
// Values already set in the terminal win over the file.
const ENV_FILE = path.join(__dirname, '.env');
if (fs.existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '127.0.0.1';

// ---------- database ----------
const db = openDb();

// Every query is a prepared statement with ? placeholders: user input never becomes SQL.
const q = {
  insertUser:  db.prepare('INSERT INTO users (id, name, college, consent_at) VALUES (?, ?, ?, ?)'),
  userExists:  db.prepare('SELECT 1 AS ok FROM users WHERE id = ?'),
  insertVisit: db.prepare('INSERT INTO visits (user_id) VALUES (?)'),
  touchUser:   db.prepare("UPDATE users SET last_seen_at = datetime('now'), visit_count = visit_count + 1 WHERE id = ?"),
  daily:       db.prepare('SELECT * FROM daily_usage ORDER BY day DESC LIMIT 30'),
};

function logVisit(id) {
  db.exec('BEGIN');
  try { q.insertVisit.run(id); q.touchUser.run(id); db.exec('COMMIT'); }
  catch (e) { db.exec('ROLLBACK'); throw e; }
}

// ---------- input checks ----------
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Trim, join spaces, drop control characters and angle brackets, cap the length.
const clean = (v, max) => typeof v === 'string'
  ? v.normalize('NFC').replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max)
  : '';

// ---------- simple per-IP rate limit (in memory) ----------
const hits = new Map();
function limited(ip, key, max, windowMs) {
  const k = key + '|' + ip, now = Date.now();
  let e = hits.get(k);
  if (!e || now > e.reset) { e = { n: 0, reset: now + windowMs }; hits.set(k, e); }
  return ++e.n > max;
}
setInterval(() => { const now = Date.now(); for (const [k, e] of hits) if (now > e.reset) hits.delete(k); }, 60_000).unref();

// ---------- responses ----------
const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://*.supabase.co; object-src 'none'; base-uri 'none'; " +
    "form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

function send(res, status, body, extra) {
  const h = { ...SECURITY_HEADERS, 'Cache-Control': 'no-store', ...(extra || {}) };
  if (body === undefined) { res.writeHead(status, h); return res.end(); }
  const s = JSON.stringify(body);
  res.writeHead(status, { ...h, 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(s) });
  res.end(s);
}

function fail(status) { return Object.assign(new Error(String(status)), { status }); }

function readJson(req) {
  return new Promise((resolve, reject) => {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return reject(fail(415));
    const chunks = []; let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > 2048) { reject(fail(413)); req.destroy(); } else chunks.push(c);
    });
    req.on('end', () => {
      try {
        const v = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!v || typeof v !== 'object' || Array.isArray(v)) return reject(fail(400));
        resolve(v);
      } catch { reject(fail(400)); }
    });
    req.on('error', reject);
  });
}

// ---------- API ----------
// ---------- admin login (accounts are made with: node server/create-admin.js) ----------
const SESSION_HOURS = 8;
const COOKIE = 'bhugol_admin';
const qa = {
  findAdmin:  db.prepare('SELECT id, username, password_hash FROM admins WHERE username = ?'),
  newSession: db.prepare("INSERT INTO admin_sessions (token_hash, admin_id, expires_at) VALUES (?, ?, datetime('now', ?))"),
  getSession: db.prepare("SELECT a.username FROM admin_sessions s JOIN admins a ON a.id = s.admin_id " +
                         "WHERE s.token_hash = ? AND s.expires_at > datetime('now')"),
  delSession: db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?'),
  purge:      db.prepare("DELETE FROM admin_sessions WHERE expires_at <= datetime('now')"),
  users:      db.prepare('SELECT name, college, created_at, last_seen_at, visit_count FROM users ' +
                         'ORDER BY last_seen_at IS NULL, last_seen_at DESC'),
};
// Used when the username does not exist, so a wrong username takes as long as a wrong password.
const DUMMY_HASH = 'scrypt$16384$8$1$' + crypto.randomBytes(16).toString('base64') + '$' + crypto.randomBytes(64).toString('base64');

const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');
function sessionCookie(req, token, maxAge) {
  const secure = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  return `${COOKIE}=${token}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${maxAge}${secure}`;
}
function readSessionToken(req) {
  const m = /(?:^|;\s*)bhugol_admin=([0-9a-f]{64})(?:;|$)/.exec(req.headers.cookie || '');
  return m ? m[1] : null;
}

async function adminApi(req, res, pathname, ip) {
  if (req.method === 'POST' && !sameSite(req.headers.origin, req.headers.host)) return send(res, 403, { error: 'origin' });

  if (pathname === '/api/admin/login') {
    if (req.method !== 'POST') return send(res, 405);
    let body;
    try { body = await readJson(req); } catch (e) { return send(res, e.status || 400, { error: 'bad_request' }); }
    const username = typeof body.username === 'string' ? body.username.trim().toLowerCase().slice(0, 64) : '';
    const password = typeof body.password === 'string' ? body.password.slice(0, 256) : '';
    // At most 10 tries per 15 minutes from one address, and 10 per username.
    if (limited(ip, 'admin-ip', 10, 900_000) || limited(username, 'admin-user', 10, 900_000)) {
      return send(res, 429, { error: 'too_many' });
    }
    const admin = username ? qa.findAdmin.get(username) : undefined;
    const ok = await verifyPassword(password, admin ? admin.password_hash : DUMMY_HASH);
    if (!admin || !ok || !password) {
      console.warn('  Admin sign-in failed.');
      return send(res, 401, { error: 'invalid' });
    }
    qa.purge.run();
    const token = crypto.randomBytes(32).toString('hex');
    qa.newSession.run(sha256(token), admin.id, `+${SESSION_HOURS} hours`);
    console.log(`  Admin "${admin.username}" signed in.`);
    return send(res, 200, { username: admin.username }, { 'Set-Cookie': sessionCookie(req, token, SESSION_HOURS * 3600) });
  }

  const token = readSessionToken(req);
  if (pathname === '/api/admin/logout') {
    if (req.method !== 'POST') return send(res, 405);
    if (token) qa.delSession.run(sha256(token));
    return send(res, 204, undefined, { 'Set-Cookie': sessionCookie(req, '', 0) });
  }

  const session = token ? qa.getSession.get(sha256(token)) : undefined;
  if (!session) return send(res, 401, { error: 'login_required' });
  if (req.method !== 'GET') return send(res, 405);
  if (pathname === '/api/admin/me') return send(res, 200, { username: session.username });
  if (pathname === '/api/admin/data') return send(res, 200, { users: qa.users.all(), daily: q.daily.all() });
  return send(res, 404, { error: 'not_found' });
}

// localhost, 127.0.0.1 and [::1] are the same computer, so they count as the same site.
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);
function sameSite(origin, host) {
  if (!origin) return true;                       // not sent by browsers for same-site requests in some cases
  let o;
  try { o = new URL(origin); } catch { return false; }
  if (o.host === host) return true;
  const [h, p = ''] = String(host || '').split(/:(?=\d+$)/);
  return LOOPBACK.has(o.hostname) && LOOPBACK.has(h) && o.port === p;
}

async function api(req, res, pathname) {
  const ip = req.socket.remoteAddress || '';

  // The page checks this to know it was opened through this server.
  if (pathname === '/api/health') {
    if (req.method !== 'GET') return send(res, 405);
    return send(res, 200, { ok: true });
  }

  if (pathname.startsWith('/api/admin/')) return adminApi(req, res, pathname, ip);

  if (req.method !== 'POST') return send(res, 405);
  // Only accept requests made by pages from this same site.
  if (!sameSite(req.headers.origin, req.headers.host)) {
    console.warn(`  Refused: page at ${req.headers.origin} is not this server (${req.headers.host}). Open http://${HOST}:${PORT} instead.`);
    return send(res, 403, { error: 'origin' });
  }

  let body;
  try { body = await readJson(req); } catch (e) { return send(res, e.status || 400, { error: 'bad_request' }); }

  if (pathname === '/api/register') {
    if (limited(ip, 'register', 10, 3_600_000)) return send(res, 429, { error: 'too_many' });
    const name = clean(body.name, 80);
    const college = clean(body.college, 150);
    const bad = [];
    if (name.length < 2) bad.push('name');
    if (college.length < 2) bad.push('college');
    if (body.consent !== true) bad.push('consent');
    if (bad.length) return send(res, 422, { error: 'invalid', fields: bad });

    // Every sign-up gets a new random id. The reply contains only that id, never anyone's data.
    const id = crypto.randomUUID();
    q.insertUser.run(id, name, college, new Date().toISOString());
    logVisit(id);
    return send(res, 200, { id });
  }

  if (pathname === '/api/visit') {
    if (limited(ip, 'visit', 120, 3_600_000)) return send(res, 429, { error: 'too_many' });
    const id = typeof body.id === 'string' && UUID.test(body.id) ? body.id.toLowerCase() : null;
    if (!id || !q.userExists.get(id)) return send(res, 404, { error: 'unknown_user' });
    logVisit(id);
    return send(res, 204);
  }

  return send(res, 404, { error: 'not_found' });
}

// ---------- static files ----------
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.json': 'application/json; charset=utf-8', '.woff2': 'font/woff2',
};

function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return send(res, 400); }
  if (rel === '/') rel = '/index.html';
  const file = path.resolve(ROOT, '.' + rel);
  const inside = path.relative(ROOT, file);
  const parts = inside.split(path.sep);
  // Never serve outside the project, dotfiles (.git, .claude) or the server folder (database lives there).
  if (!inside || inside.startsWith('..') || path.isAbsolute(inside) || parts.some(p => p.startsWith('.')) || parts[0] === 'server') {
    return send(res, 404);
  }
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type) return send(res, 404);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404);
    res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': type, 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

// ---------- server ----------
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = new URL(req.url, 'http://localhost').pathname; } catch { return send(res, 400); }
  if (pathname.startsWith('/api/')) {
    // One line per API call in the terminal (no personal data), so problems are easy to see.
    res.on('finish', () => console.log(`${new Date().toLocaleTimeString()}  ${req.method} ${pathname} → ${res.statusCode}`));
    api(req, res, pathname).catch(err => { console.error(err); if (!res.headersSent) send(res, 500, { error: 'server' }); });
  } else if (req.method === 'GET' || req.method === 'HEAD') {
    serveStatic(req, res, pathname);
  } else {
    send(res, 405);
  }
});
server.requestTimeout = 10_000;
server.headersTimeout = 10_000;

server.listen(PORT, HOST, () => {
  console.log(`भूगोल अध्ययन is running. Open this address in your browser: http://${HOST}:${PORT}`);
  console.log('(Do not open index.html directly or with Live Server: the sign-up form only works at the address above.)');
  console.log(`Database: ${DB_FILE}`);
  const admins = db.prepare('SELECT COUNT(*) AS n FROM admins').get().n;
  console.log(admins
    ? `Admin dashboard: http://${HOST}:${PORT}/admin.html`
    : 'No admin account yet. Create one with:  node server/create-admin.js');
});
