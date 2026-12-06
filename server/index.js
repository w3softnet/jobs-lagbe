import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, 'jobs-lagbe.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL DEFAULT 'employee',
    name TEXT NOT NULL,
    mobile TEXT UNIQUE NOT NULL,
    email TEXT,
    password_hash TEXT NOT NULL,
    category TEXT, title TEXT, details TEXT, address TEXT,
    experience TEXT, expected TEXT, subject TEXT,
    sector TEXT, plan TEXT DEFAULT 'Standard',
    status TEXT DEFAULT 'Pending',
    views INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, password_hash TEXT);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER, kind TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS circulars (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, company TEXT, title TEXT, category TEXT, location TEXT, type TEXT, salary TEXT, status TEXT DEFAULT 'Pending', applicants INTEGER DEFAULT 0, posted TEXT);
  CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY, user_id INTEGER, payer TEXT, purpose TEXT, amount INTEGER, method TEXT, status TEXT, date TEXT);
  CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, from_name TEXT, email TEXT, subject TEXT, body TEXT, date TEXT, unread INTEGER DEFAULT 1);
`);

const hash = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(password, salt, 32).toString('hex')}`;
};
const verify = (password, stored) => {
  const [salt, key] = String(stored || '').split(':');
  if (!salt || !key) return false;
  return crypto.scryptSync(password, salt, 32).toString('hex') === key;
};

const one = (sql, ...args) => db.prepare(sql).get(...args);
const all = (sql, ...args) => db.prepare(sql).all(...args);
const run = (sql, ...args) => db.prepare(sql).run(...args);
const token = () => crypto.randomUUID();
const now = () => new Date().toISOString().slice(0, 10);

// ---------- seed ----------
if (!one('SELECT COUNT(*) AS c FROM admins').c) {
  run('INSERT INTO admins (name, email, password_hash) VALUES (?, ?, ?)', 'Admin User', 'admin@jobslagbe.com', hash('admin123'));
}
if (!one('SELECT COUNT(*) AS c FROM users').c) {
  const demo = [
    ['employee', 'Rafiq Hasan', '01711110001', 'rafiq@example.com', 'Driver & Transport', 'Dhaka', '28000', 'Approved', 92],
    ['employee', 'Tasnim Akter', '01711110002', 'tasnim@example.com', 'Teacher & Education', 'Dhaka', '42000', 'Approved', 88],
    ['employee', 'Abul Kashem', '01711110003', 'kashem@example.com', 'Restaurant, Chef & Kitchen', 'Chattogram', '35000', 'Pending', 65],
    ['employee', 'Farhana Islam', '01711110004', 'farhana@example.com', 'Nurse / Caregiver', 'Dhaka', '38000', 'Approved', 81],
    ['employee', 'Jahangir Alam', '01711110005', 'jahangir@example.com', 'Security Guard & Bouncer', 'Dhaka', '22000', 'Pending', 54],
    ['company', 'Northstar Hospitality', '01722220001', 'hr@northstar.com', 'Hospitality', 'Gulshan, Dhaka', '', 'Verified', 0],
    ['company', 'Meghna Learning Centre', '01722220002', 'career@meghna.com', 'Education', 'Uttara, Dhaka', '', 'Verified', 0],
    ['company', 'Eastern Logistics', '01722220003', 'jobs@eastern.com', 'Transport', 'Chattogram', '', 'Pending', 0],
    ['company', 'Padma Textiles Ltd.', '01722220004', 'career@padma.com', 'Garments', 'Gazipur', '', 'Verified', 0]
  ];
  for (const [role, name, mobile, email, category, address, expected, status, completion] of demo) {
    run('INSERT INTO users (role,name,mobile,email,password_hash,category,address,expected,status,views,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
      role, name, mobile, email, hash('password123'), category, address, expected, status, role === 'employee' ? 40 : 0, now());
  }
  const companies = all("SELECT id, name, category, address FROM users WHERE role='company'");
  const circ = [
    [companies[0].id, 'Northstar Hospitality', 'Restaurant service team', 'Restaurant, Chef & Kitchen', 'Gulshan, Dhaka', 'Full-time', '৳25k–35k', 'Live', 46],
    [companies[1].id, 'Meghna Learning Centre', 'Primary school teachers', 'Teacher & Education', 'Uttara, Dhaka', 'Part-time', '৳30k–42k', 'Live', 38],
    [companies[2].id, 'Eastern Logistics', 'Delivery & route staff', 'Delivery Man & Courier', 'Chattogram', 'Shift-based', '৳22k–28k', 'Pending', 21],
    [companies[3].id, 'Padma Textiles Ltd.', 'Garment quality inspector', 'Garments & Textile', 'Gazipur', 'Full-time', '৳20k–26k', 'Live', 64]
  ];
  for (const c of circ) run('INSERT INTO circulars (user_id,company,title,category,location,type,salary,status,applicants,posted) VALUES (?,?,?,?,?,?,?,?,?,?)', ...c, now());
  const pays = [
    ['TXN-90071', 'Rafiq Hasan', 'Profile publish', 100, 'bKash', 'Paid', '2026-12-05'],
    ['TXN-90070', 'Padma Textiles Ltd.', 'Featured circular', 500, 'Bank', 'Paid', '2026-12-05'],
    ['TXN-90069', 'Tasnim Akter', 'Profile publish', 100, 'Nagad', 'Paid', '2026-12-04'],
    ['TXN-90068', 'Eastern Logistics', 'Standard circular', 100, 'bKash', 'Pending', '2026-12-04'],
    ['TXN-90067', 'Nusrat Jahan', 'Profile publish', 100, 'bKash', 'Paid', '2026-12-03']
  ];
  for (const p of pays) run('INSERT INTO payments (id,payer,purpose,amount,method,status,date) VALUES (?,?,?,?,?,?,?)', ...p);
  run('INSERT INTO messages (from_name,email,subject,body,date,unread) VALUES (?,?,?,?,?,1)',
    'Northstar Hospitality', 'hr@northstar.com', 'Bulk hiring support', 'We need help publishing 10 circulars for our new branch in Banani.', '2026-12-05 10:42');
  run('INSERT INTO messages (from_name,email,subject,body,date,unread) VALUES (?,?,?,?,?,1)',
    'Tasnim Akter', 'tasnim@example.com', 'Profile verification', 'My CV is uploaded but my profile still shows pending. Please review.', '2026-12-05 09:15');
}

// ---------- helpers ----------
const json = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS' });
  res.end(JSON.stringify(data));
};
const body = (req) => new Promise((resolve) => {
  let raw = '';
  req.on('data', chunk => { raw += chunk; });
  req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { resolve({}); } });
});
const bearer = (req) => (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
const userFrom = (req, kind = 'user') => {
  const t = bearer(req);
  if (!t) return null;
  const s = one('SELECT * FROM sessions WHERE token = ? AND kind = ?', t, kind);
  return s ? one('SELECT * FROM users WHERE id = ?', s.user_id) : null;
};
const publicUser = (u) => ({ id: u.id, role: u.role, name: u.name, mobile: u.mobile, email: u.email, category: u.category, status: u.status, avatar: '' });

// ---------- routes ----------
const routes = [];
const on = (method, pattern, handler) => routes.push({ method, pattern, handler });

on('POST', /^\/api\/auth\/signup$/, async (req, res) => {
  const b = await body(req);
  const role = b.role === 'company' ? 'company' : 'employee';
  const name = String(b.name || '').trim();
  const mobile = String(b.mobile || '').trim();
  const email = String(b.email || '').trim();
  const password = String(b.password || '');
  if (!name || !mobile || !password) return json(res, 400, { error: 'Name, mobile and password are required.' });
  if (one('SELECT id FROM users WHERE mobile = ?', mobile)) return json(res, 409, { error: 'An account with this mobile number already exists.' });
  const result = run('INSERT INTO users (role,name,mobile,email,password_hash,status,created_at) VALUES (?,?,?,?,?,?,?)',
    role, name, mobile, email, hash(password), 'Pending', now());
  const user = one('SELECT * FROM users WHERE id = ?', Number(result.lastInsertRowid));
  const t = token();
  run('INSERT INTO sessions (token,user_id,kind) VALUES (?,?,?)', t, user.id, 'user');
  if (role === 'company') {
    run('INSERT INTO circulars (user_id,company,title,category,location,type,salary,status,applicants,posted) VALUES (?,?,?,?,?,?,?,?,?,?)',
      user.id, name, 'New hiring circular', 'Other Jobs & Occupations', email || 'Bangladesh', 'Full-time', 'Negotiable', 'Pending', 0, now());
  } else {
    run('INSERT INTO payments (id,user_id,payer,purpose,amount,method,status,date) VALUES (?,?,?,?,?,?,?,?)',
      'TXN-' + Date.now().toString().slice(-6), user.id, name, 'Profile publish', 100, 'Pending', 'Pending', now());
  }
  json(res, 201, { token: t, user: publicUser(user) });
});

on('POST', /^\/api\/auth\/signin$/, async (req, res) => {
  const b = await body(req);
  const id = String(b.identifier || '').trim();
  const user = one("SELECT * FROM users WHERE mobile = ? OR (email IS NOT NULL AND email != '' AND email = ?)", id, id);
  if (!user || !verify(String(b.password || ''), user.password_hash)) return json(res, 401, { error: 'Invalid mobile/email or password.' });
  const t = token();
  run('INSERT INTO sessions (token,user_id,kind) VALUES (?,?,?)', t, user.id, 'user');
  json(res, 200, { token: t, user: publicUser(user) });
});

on('GET', /^\/api\/auth\/me$/, (req, res) => {
  const u = userFrom(req);
  if (!u) return json(res, 401, { error: 'Not signed in.' });
  json(res, 200, { user: publicUser(u) });
});

on('POST', /^\/api\/auth\/signout$/, (req, res) => {
  run('DELETE FROM sessions WHERE token = ?', bearer(req));
  json(res, 200, { ok: true });
});

on('GET', /^\/api\/profile$/, (req, res) => {
  const u = userFrom(req);
  if (!u) return json(res, 401, { error: 'Not signed in.' });
  json(res, 200, { profile: { category: u.category, name: u.name, mobile: u.mobile, email: u.email, address: u.address, experience: u.experience, expected: u.expected, subject: u.subject, title: u.title, details: u.details, status: u.status, role: u.role } });
});

on('PUT', /^\/api\/profile$/, async (req, res) => {
  const u = userFrom(req);
  if (!u) return json(res, 401, { error: 'Not signed in.' });
  const b = await body(req);
  run(`UPDATE users SET category=?, name=?, mobile=?, email=?, address=?, experience=?, expected=?, subject=?, title=?, details=? WHERE id=?`,
    b.category ?? u.category, b.name || u.name, b.mobile || u.mobile, b.email ?? u.email, b.address ?? u.address,
    b.experience ?? u.experience, b.expected ?? u.expected, b.subject ?? u.subject, b.title ?? u.title, b.details ?? u.details, u.id);
  json(res, 200, { ok: true, status: u.status });
});

// admin auth
on('POST', /^\/api\/admin\/login$/, async (req, res) => {
  const b = await body(req);
  const admin = one('SELECT * FROM admins WHERE email = ?', String(b.email || '').trim().toLowerCase());
  if (!admin || !verify(String(b.password || ''), admin.password_hash)) return json(res, 401, { error: 'Invalid credentials.' });
  const t = token();
  run('INSERT INTO sessions (token,user_id,kind) VALUES (?,?,?)', t, admin.id, 'admin');
  json(res, 200, { token: t, admin: { id: admin.id, name: admin.name, email: admin.email } });
});

const adminOnly = (req, res) => {
  const t = bearer(req);
  const s = t && one("SELECT * FROM sessions WHERE token = ? AND kind = 'admin'", t);
  if (!s) { json(res, 401, { error: 'Admin authentication required.' }); return false; }
  return true;
};

on('GET', /^\/api\/admin\/overview$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  const candidates = one("SELECT COUNT(*) AS c FROM users WHERE role='employee'").c;
  const live = one("SELECT COUNT(*) AS c FROM circulars WHERE status='Live'").c;
  const companies = one("SELECT COUNT(*) AS c FROM users WHERE role='company'").c;
  const pending = one("SELECT COUNT(*) AS c FROM users WHERE role='employee' AND status='Pending'").c;
  const revenue = one("SELECT COALESCE(SUM(amount),0) AS s FROM payments WHERE status='Paid'").s;
  json(res, 200, { candidates, live, companies, pending, revenue });
});

on('GET', /^\/api\/admin\/candidates$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  json(res, 200, all("SELECT id, name, category AS role, address AS place, expected AS salary, status, views AS completion, created_at AS joined FROM users WHERE role='employee' ORDER BY id DESC"));
});

on('PATCH', /^\/api\/admin\/candidates\/(\d+)$/, async (req, res, m) => {
  if (!adminOnly(req, res)) return;
  const b = await body(req);
  run('UPDATE users SET status=? WHERE id=?', b.status, Number(m[1]));
  json(res, 200, { ok: true });
});

on('GET', /^\/api\/admin\/companies$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  const rows = all("SELECT id, name, sector, address AS location, status, plan FROM users WHERE role='company' ORDER BY id DESC");
  json(res, 200, rows.map(r => ({ ...r, sector: r.sector || 'General', plan: r.plan || 'Standard', circulars: one('SELECT COUNT(*) AS c FROM circulars WHERE user_id=?', r.id).c })));
});

on('PATCH', /^\/api\/admin\/companies\/(\d+)$/, async (req, res, m) => {
  if (!adminOnly(req, res)) return;
  const b = await body(req);
  run('UPDATE users SET status=? WHERE id=?', b.status, Number(m[1]));
  json(res, 200, { ok: true });
});

on('GET', /^\/api\/admin\/circulars$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  json(res, 200, all('SELECT id, title, company, category, location, type, salary, applicants, status, posted FROM circulars ORDER BY id DESC'));
});

on('PATCH', /^\/api\/admin\/circulars\/(\d+)$/, async (req, res, m) => {
  if (!adminOnly(req, res)) return;
  const b = await body(req);
  run('UPDATE circulars SET status=? WHERE id=?', b.status, Number(m[1]));
  json(res, 200, { ok: true });
});

on('GET', /^\/api\/admin\/payments$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  json(res, 200, all('SELECT id, payer, purpose, amount, method, status, date FROM payments ORDER BY date DESC, id DESC'));
});

on('GET', /^\/api\/admin\/messages$/, (req, res) => {
  if (!adminOnly(req, res)) return;
  json(res, 200, all('SELECT id, from_name AS "from", email, subject, body, date, unread FROM messages ORDER BY id DESC'));
});

on('PATCH', /^\/api\/admin\/messages\/(\d+)$/, async (req, res, m) => {
  if (!adminOnly(req, res)) return;
  const b = await body(req);
  run('UPDATE messages SET unread=? WHERE id=?', b.unread ? 1 : 0, Number(m[1]));
  json(res, 200, { ok: true });
});

on('POST', /^\/api\/admin\/messages$/, async (req, res) => {
  const b = await body(req);
  run('INSERT INTO messages (from_name,email,subject,body,date,unread) VALUES (?,?,?,?,?,1)', b.name || 'Website visitor', b.email || '', b.subject || 'New message', b.body || '', new Date().toISOString().slice(0, 16).replace('T', ' '));
  json(res, 201, { ok: true });
});

on('GET', /^\/api\/health$/, (req, res) => json(res, 200, { ok: true }));

// ---------- server ----------
export const handler = async (req, res) => {
  if (req.method === 'OPTIONS') return json(res, 204, {});
  const url = new URL(req.url, 'http://localhost');
  for (const route of routes) {
    if (route.method !== req.method) continue;
    const m = url.pathname.match(route.pattern);
    if (!m) continue;
    try {
      await route.handler(req, res, m);
    } catch (error) {
      console.error(error);
      json(res, 500, { error: 'Server error.' });
    }
    return;
  }
  json(res, 404, { error: 'Not found.' });
};

const PORT = process.env.PORT || 4000;
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  http.createServer(handler).listen(PORT, () => console.log(`JobsLagbe API running on http://localhost:${PORT}`));
}
