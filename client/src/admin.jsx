import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Building2, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CreditCard, Eye, FileText, Filter, Inbox, LayoutDashboard, LogOut,
  Mail, MapPin, Menu, MessageCircle, Pencil, Phone, Plus, Search, Settings, ShieldCheck, Tags,
  Trash2, TrendingUp, UsersRound, Wallet, X, XCircle
} from 'lucide-react';
import './admin.css';
import { adminApi, setToken as setStoredToken, getToken } from './api.js';

const ADMIN_EMAIL = 'admin@jobslagbe.com';
const ADMIN_PASS = 'admin123';

const money = (n) => '৳' + Number(n || 0).toLocaleString('en-US');

const seedCandidates = [
  { id: 1, name: 'Rafiq Hasan', role: 'Professional Driver', place: 'Dhaka', salary: 28000, status: 'Approved', completion: 92, joined: '2026-11-27', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80' },
  { id: 2, name: 'Tasnim Akter', role: 'Mathematics Teacher', place: 'Dhaka', salary: 42000, status: 'Approved', completion: 88, joined: '2026-11-26', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80' },
  { id: 3, name: 'Abul Kashem', role: 'Chef / Cook', place: 'Chattogram', salary: 35000, status: 'Pending', completion: 65, joined: '2026-11-25', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80' },
  { id: 4, name: 'Farhana Islam', role: 'Staff Nurse', place: 'Dhaka', salary: 38000, status: 'Approved', completion: 81, joined: '2026-11-24', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&q=80' },
  { id: 5, name: 'Jahangir Alam', role: 'Security Guard', place: 'Dhaka', salary: 22000, status: 'Pending', completion: 54, joined: '2026-11-23', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80' },
  { id: 6, name: 'Sabbir Ahmed', role: 'Delivery Rider', place: 'Dhaka', salary: 24000, status: 'Suspended', completion: 47, joined: '2026-11-22', photo: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=80&q=80' },
  { id: 7, name: 'Nusrat Jahan', role: 'Graphic Designer', place: 'Dhaka', salary: 45000, status: 'Approved', completion: 96, joined: '2026-11-21', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80' },
  { id: 8, name: 'Mizanur Rahman', role: 'Warehouse Supervisor', place: 'Chattogram', salary: 32000, status: 'Pending', completion: 73, joined: '2026-11-20', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&q=80' },
  { id: 9, name: 'Shirin Sultana', role: 'Receptionist', place: 'Dhaka', salary: 20000, status: 'Approved', completion: 79, joined: '2026-11-19', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80' },
  { id: 10, name: 'Kamal Hossain', role: 'Electrician', place: 'Dhaka', salary: 30000, status: 'Approved', completion: 84, joined: '2026-11-18', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&q=80' }
];

const seedCompanies = [
  { id: 1, name: 'Northstar Hospitality', sector: 'Hospitality', location: 'Gulshan, Dhaka', circulars: 4, status: 'Verified', plan: 'Top' },
  { id: 2, name: 'Meghna Learning Centre', sector: 'Education', location: 'Uttara, Dhaka', circulars: 6, status: 'Verified', plan: 'Standard' },
  { id: 3, name: 'Eastern Logistics', sector: 'Transport', location: 'Chattogram', circulars: 3, status: 'Pending', plan: 'Standard' },
  { id: 4, name: 'Padma Textiles Ltd.', sector: 'Garments', location: 'Gazipur', circulars: 8, status: 'Verified', plan: 'Top' },
  { id: 5, name: 'SureCell Telecom', sector: 'IT & Telecom', location: 'Banani, Dhaka', circulars: 1, status: 'Pending', plan: 'Standard' },
  { id: 6, name: 'Agrabad Foods', sector: 'Restaurant', location: 'Chattogram', circulars: 2, status: 'Suspended', plan: 'Standard' }
];

const seedCirculars = [
  { id: 101, title: 'Restaurant service team', company: 'Northstar Hospitality', category: 'Restaurant, Chef & Kitchen', location: 'Gulshan, Dhaka', type: 'Full-time', salary: '৳25k–35k', applicants: 46, status: 'Live', posted: '2026-12-04' },
  { id: 102, title: 'Primary school teachers', company: 'Meghna Learning Centre', category: 'Teacher & Education', location: 'Uttara, Dhaka', type: 'Part-time', salary: '৳30k–42k', applicants: 38, status: 'Live', posted: '2026-12-03' },
  { id: 103, title: 'Delivery & route staff', company: 'Eastern Logistics', category: 'Delivery Man & Courier', location: 'Chattogram', type: 'Shift-based', salary: '৳22k–28k', applicants: 21, status: 'Pending', posted: '2026-12-02' },
  { id: 104, title: 'Garment quality inspector', company: 'Padma Textiles Ltd.', category: 'Garments & Textile', location: 'Gazipur', type: 'Full-time', salary: '৳20k–26k', applicants: 64, status: 'Live', posted: '2026-12-01' },
  { id: 105, title: 'Home tutor (Physics)', company: 'SureCell Telecom', category: 'Home Tutor', location: 'Dhanmondi, Dhaka', type: 'Part-time', salary: '৳18k–24k', applicants: 12, status: 'Pending', posted: '2026-11-30' },
  { id: 106, title: 'Kitchen helper', company: 'Agrabad Foods', category: 'Restaurant, Chef & Kitchen', location: 'Chattogram', type: 'Full-time', salary: '৳15k–19k', applicants: 9, status: 'Expired', posted: '2026-11-10' }
];

const seedPayments = [
  { id: 'TXN-90071', payer: 'Rafiq Hasan', purpose: 'Profile publish', amount: 100, method: 'bKash', status: 'Paid', date: '2026-12-05' },
  { id: 'TXN-90070', payer: 'Padma Textiles Ltd.', purpose: 'Featured circular', amount: 500, method: 'Bank', status: 'Paid', date: '2026-12-05' },
  { id: 'TXN-90069', payer: 'Tasnim Akter', purpose: 'Profile publish', amount: 100, method: 'Nagad', status: 'Paid', date: '2026-12-04' },
  { id: 'TXN-90068', payer: 'Eastern Logistics', purpose: 'Standard circular', amount: 100, method: 'bKash', status: 'Pending', date: '2026-12-04' },
  { id: 'TXN-90067', payer: 'Nusrat Jahan', purpose: 'Profile publish', amount: 100, method: 'bKash', status: 'Paid', date: '2026-12-03' },
  { id: 'TXN-90066', payer: 'SureCell Telecom', purpose: 'Featured circular', amount: 500, method: 'Card', status: 'Refunded', date: '2026-12-02' },
  { id: 'TXN-90065', payer: 'Jahangir Alam', purpose: 'Profile publish', amount: 100, method: 'Nagad', status: 'Failed', date: '2026-12-01' }
];

const seedMessages = [
  { id: 1, from: 'Northstar Hospitality', email: 'hr@northstar.com', subject: 'Bulk hiring support', body: 'We need help publishing 10 circulars for our new branch in Banani.', date: '2026-12-05 10:42', unread: true },
  { id: 2, from: 'Tasnim Akter', email: 'tasnim@example.com', subject: 'Profile verification', body: 'My CV is uploaded but my profile still shows pending. Please review.', date: '2026-12-05 09:15', unread: true },
  { id: 3, from: 'Padma Textiles Ltd.', email: 'career@padma.com', subject: 'Invoice request', body: 'Please send the invoice for the featured circular purchased yesterday.', date: '2026-12-04 17:03', unread: false },
  { id: 4, from: 'SureCell Telecom', email: 'jobs@surecell.com', subject: 'Payment failed', body: 'Our card payment failed twice. Can we pay through bank transfer?', date: '2026-12-04 11:20', unread: false }
];

const seedCategories = [
  { name: 'Home Tutor', count: 312 }, { name: 'Teacher & Education', count: 342 },
  { name: 'Graphic Designer & Editor', count: 298 }, { name: 'Driver & Transport', count: 286 },
  { name: 'Sales & Marketing', count: 274 }, { name: 'Restaurant, Chef & Kitchen', count: 261 },
  { name: 'Construction & Real Estate', count: 248 }, { name: 'Delivery Man & Courier', count: 237 },
  { name: 'Retail Sales Associate', count: 224 }, { name: 'Security Guard & Bouncer', count: 212 },
  { name: 'Warehouse Staff', count: 198 }, { name: 'Data Entry & Computer Operator', count: 187 }
];

const NAV_GROUPS = [
  { label: 'Main', items: [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'candidates', label: 'Candidates', icon: UsersRound },
    { key: 'companies', label: 'Companies', icon: Building2 },
    { key: 'circulars', label: 'Job Circulars', icon: BriefcaseBusiness }
  ] },
  { label: 'Manage', items: [
    { key: 'categories', label: 'Categories', icon: Tags },
    { key: 'payments', label: 'Payments', icon: CreditCard },
    { key: 'messages', label: 'Messages', icon: MessageCircle }
  ] },
  { label: 'System', items: [
    { key: 'settings', label: 'Settings', icon: Settings }
  ] }
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SERIES_A = [180, 260, 340, 300, 420, 610, 690, 640, 760, 880, 820, 980];
const SERIES_B = [140, 210, 280, 260, 330, 460, 540, 600, 620, 700, 760, 900];

function smooth(points) {
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}

function GrowthLineChart() {
  const W = 640, H = 280, padL = 46, padR = 14, padT = 18, padB = 30;
  const max = 1200;
  const toPoints = (data) => data.map((v, i) => ({
    x: padL + (i * (W - padL - padR)) / (data.length - 1),
    y: padT + (1 - v / max) * (H - padT - padB)
  }));
  const a = toPoints(SERIES_A);
  const b = toPoints(SERIES_B);
  return <svg className="ad-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Monthly growth chart">
    {[0, 200, 400, 600, 800, 1000, 1200].map(v => {
      const y = padT + (1 - v / max) * (H - padT - padB);
      return <g key={v}>
        <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#ece8f1" strokeDasharray="4 5" />
        <text x={padL - 8} y={y + 4} textAnchor="end" className="ad-axis">${v}</text>
      </g>;
    })}
    <path d={`${smooth(a)} L${a[a.length - 1].x},${H - padB} L${a[0].x},${H - padB} Z`} fill="url(#gradA)" opacity=".55" />
    <defs>
      <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2f6fed" stopOpacity=".28" />
        <stop offset="100%" stopColor="#2f6fed" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={smooth(b)} fill="none" stroke="#c9c1d6" strokeWidth="2" strokeDasharray="5 6" />
    <path d={smooth(a)} fill="none" stroke="#2f6fed" strokeWidth="3" />
    {a.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#fff" stroke="#2f6fed" strokeWidth="2" />)}
    {MONTHS.map((m, i) => <text key={m} x={a[i].x} y={H - 8} textAnchor="middle" className="ad-axis">{m}</text>)}
  </svg>;
}

function Donut({ segments, center, sub }) {
  let acc = 0;
  const stops = segments.map(s => {
    const from = acc;
    acc += s.value;
    return `${s.color} ${from}% ${acc}%`;
  });
  return <div className="ad-donut" style={{ background: `conic-gradient(${stops.join(',')})` }}>
    <span className="ad-donut-hole">
      {center && <><b>{center}</b><small>{sub}</small></>}
    </span>
  </div>;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token } = await adminApi.login({ email: email.trim().toLowerCase(), password });
      setStoredToken(token, 'admin');
      onLogin();
    } catch (err) {
      setError(err.message || 'Invalid credentials. Use the demo account shown below.');
    } finally {
      setBusy(false);
    }
  };

  return <div className="ad-login">
    <aside className="ad-login-brand">
      <div className="ad-login-logo">
        <img src="/assets/jobs-lagbe-mark.jpeg" alt="" />
        <div><strong>JobsLagbe</strong><span>Admin Console</span></div>
      </div>
      <div className="ad-login-hero">
        <span className="ad-login-kicker">OPERATIONS CENTER</span>
        <h1>Run the platform<br />with confidence.</h1>
        <p>Review candidates, approve circulars, track payments and keep every directory current — all from one place.</p>
        <ul>
          <li><CheckCircle2 size={18} /> Candidate &amp; company verification</li>
          <li><CheckCircle2 size={18} /> Circular approvals and featured placements</li>
          <li><CheckCircle2 size={18} /> Payments, messages and category control</li>
        </ul>
      </div>
      <p className="ad-login-foot">© 2026 JobsLagbe · Internal use only</p>
    </aside>

    <main className="ad-login-main">
      <form className="ad-login-card" onSubmit={submit}>
        <span className="ad-login-badge"><ShieldCheck size={15} /> Secure admin access</span>
        <h2>Welcome back</h2>
        <p className="ad-login-sub">Sign in to manage the JobsLagbe platform.</p>

        <label className="ad-field">
          <span>Email address</span>
          <div className="ad-input-wrap"><Mail size={17} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@jobslagbe.com" required /></div>
        </label>
        <label className="ad-field">
          <span>Password</span>
          <div className="ad-input-wrap"><ShieldCheck size={17} /><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required /></div>
        </label>

        <div className="ad-login-row">
          <label className="ad-check"><input type="checkbox" defaultChecked /> <span>Remember me</span></label>
          <button type="button" className="ad-link-btn" onClick={() => setError('Password reset is handled by the super admin.')}>Forgot password?</button>
        </div>

        {error && <p className="ad-login-error" role="alert">{error}</p>}

        <button type="submit" className="ad-btn ad-btn-primary ad-btn-block" disabled={busy}>{busy ? 'Signing in…' : 'Sign in to dashboard'} <ArrowRight size={17} /></button>

        <div className="ad-demo-box">
          <strong>Demo credentials</strong>
          <span>Email: {ADMIN_EMAIL}</span>
          <span>Password: {ADMIN_PASS}</span>
        </div>
        <a className="ad-back-site" href="#/">← Back to JobsLagbe website</a>
      </form>
    </main>
  </div>;
}

function StatusPill({ status }) {
  const map = {
    Approved: 'ok', Verified: 'ok', Live: 'ok', Paid: 'ok',
    Pending: 'warn', Suspended: 'bad', Expired: 'muted', Refunded: 'muted',
    Failed: 'bad', Rejected: 'bad', Unread: 'info'
  };
  return <span className={`ad-pill ad-pill-${map[status] || 'muted'}`}>{status}</span>;
}

function SectionHead({ title, subtitle, children }) {
  return <div className="ad-page-head">
    <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    <div className="ad-page-head-actions">{children}</div>
  </div>;
}

function Dashboard({ candidates, circulars, payments, overview, go }) {
  const pendingCandidates = candidates.filter(c => c.status === 'Pending').length;
  const liveCirculars = circulars.filter(c => c.status === 'Live').length;
  const revenue = payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
  const stats = [
    { label: 'Total candidates', value: overview ? overview.candidates.toLocaleString('en-US') : '4,510', trend: '+31%', up: true, icon: UsersRound },
    { label: 'Live circulars', value: overview ? overview.live.toLocaleString('en-US') : '3,521', trend: '+24%', up: false, icon: BriefcaseBusiness },
    { label: 'Registered companies', value: overview ? overview.companies.toLocaleString('en-US') : '2,145', trend: '+12%', up: true, icon: Building2 },
    { label: 'Profile views', value: overview ? '152,000' : '152,000', trend: '+22%', up: true, icon: Eye }
  ];

  const newest = candidates.slice(0, 4);
  const divisions = [
    { name: 'Dhaka', value: 68 }, { name: 'Chattogram', value: 52 },
    { name: 'Gazipur', value: 38 }, { name: 'Sylhet', value: 27 }, { name: 'Khulna', value: 19 }
  ];

  return <>
    <SectionHead title="General Report" subtitle="Live overview of the JobsLagbe platform.">
      <button className="ad-btn ad-btn-ghost" onClick={() => window.location.reload()}><ArrowDown size={16} /> Reload data</button>
    </SectionHead>

    <div className="ad-stat-grid">
      {stats.map(({ label, value, trend, up, icon: Icon }) => <article className="ad-stat" key={label}>
        <div className="ad-stat-top">
          <span className="ad-stat-icon"><Icon size={22} /></span>
          <span className={`ad-trend ${up ? 'is-up' : 'is-down'}`}>{up ? '↑' : '↓'} {trend.replace('+', '')}</span>
        </div>
        <p className="ad-stat-value">{value}</p>
        <p className="ad-stat-label">{label}</p>
      </article>)}
    </div>

    <div className="ad-grid-2 ad-grid-charts">
      <section className="ad-card">
        <div className="ad-card-head">
          <div><h2>Platform Growth</h2><p className="ad-card-sub"><b>৳15,000</b> This month · ৳10,000 last month</p></div>
          <div className="ad-chip-select"><Filter size={15} /> This year <ChevronDown size={15} /></div>
        </div>
        <GrowthLineChart />
      </section>

      <section className="ad-card">
        <div className="ad-card-head"><h2>Profiles by category</h2><button className="ad-link-btn" onClick={() => go('categories')}>See all</button></div>
        <div className="ad-donut-wrap">
          <Donut segments={[{ value: 62, color: '#2f6fed' }, { value: 28, color: '#f7941d' }, { value: 10, color: '#ffcf66' }]} center="4,510" sub="profiles" />
          <ul className="ad-legend">
            <li><i style={{ background: '#f7941d' }} /><span>Service &amp; driver</span><b>62%</b></li>
            <li><i style={{ background: '#2f6fed' }} /><span>Education &amp; office</span><b>28%</b></li>
            <li><i style={{ background: '#ffcf66' }} /><span>Other trades</span><b>10%</b></li>
          </ul>
        </div>
      </section>

      <section className="ad-card">
        <div className="ad-card-head"><h2>Applications by experience</h2><button className="ad-link-btn" onClick={() => go('candidates')}>See all</button></div>
        <div className="ad-donut-wrap">
          <Donut segments={[{ value: 55, color: '#2f6fed' }, { value: 33, color: '#4f8bf7' }, { value: 12, color: '#f7941d' }]} center="1,284" sub="applications" />
          <ul className="ad-legend">
            <li><i style={{ background: '#2f6fed' }} /><span>1–3 years</span><b>55%</b></li>
            <li><i style={{ background: '#4f8bf7' }} /><span>3–5 years</span><b>33%</b></li>
            <li><i style={{ background: '#f7941d' }} /><span>5+ years</span><b>12%</b></li>
          </ul>
        </div>
      </section>
    </div>

    <div className="ad-grid-2">
      <section className="ad-card">
        <div className="ad-card-head">
          <div><h2>Hiring demand by division</h2><p className="ad-card-sub">250 official circulars across 21 districts.</p></div>
          <span className="ad-chip-select">Filter by city <ChevronDown size={15} /></span>
        </div>
        <div className="ad-bars">
          {divisions.map(d => <div className="ad-bar-row" key={d.name}>
            <span className="ad-bar-name"><MapPin size={14} /> {d.name}</span>
            <span className="ad-bar-track"><span style={{ width: `${d.value}%` }} /></span>
            <b>{d.value}</b>
          </div>)}
        </div>
        <div className="ad-mini-stats">
          <div><p>Pending review</p><b>{pendingCandidates} candidates</b></div>
          <div><p>Live circulars</p><b>{liveCirculars} open</b></div>
          <div><p>Revenue collected</p><b>{money(revenue)}</b></div>
        </div>
      </section>

      <section className="ad-card">
        <div className="ad-card-head"><h2>Newest candidates</h2><button className="ad-link-btn" onClick={() => go('candidates')}>See all</button></div>
        <ul className="ad-people">
          {newest.map(p => <li key={p.id}>
            {p.photo ? <img src={p.photo} alt="" className="ad-avatar" /> : <span className="ad-avatar ad-avatar-letter">{String(p.name || '?').charAt(0)}</span>}
            <div><strong>{p.name}</strong><span>{p.role} · {p.place}</span></div>
            <span className="ad-pill ad-pill-ok">{p.status === 'Approved' ? 'Approved' : p.status}</span>
          </li>)}
        </ul>
      </section>
    </div>

    <section className="ad-card">
      <div className="ad-card-head"><h2>Recent circulars</h2><button className="ad-link-btn" onClick={() => go('circulars')}>Manage circulars <ArrowUpRight size={14} /></button></div>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr><th>Circular</th><th>Company</th><th>Location</th><th>Applicants</th><th>Status</th><th>Posted</th></tr></thead>
          <tbody>{circulars.slice(0, 5).map(c => <tr key={c.id}>
            <td><strong>{c.title}</strong><small>{c.category}</small></td>
            <td>{c.company}</td><td>{c.location}</td><td>{c.applicants}</td>
            <td><StatusPill status={c.status} /></td><td>{c.posted}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
  </>;
}

function Candidates({ list, setList, toast }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');
  const shown = useMemo(() => list.filter(c => {
    const hit = `${c.name} ${c.role} ${c.place}`.toLowerCase().includes(q.toLowerCase());
    return hit && (filter === 'All' || c.status === filter);
  }), [list, q, filter]);
  const setStatus = (id, status) => {
    setList(list.map(c => c.id === id ? { ...c, status } : c));
    adminApi.setCandidateStatus(id, status).then(() => toast(`Candidate ${status.toLowerCase()} and saved.`)).catch(() => toast('Updated locally — server sync failed.'));
  };

  return <>
    <SectionHead title="Candidates" subtitle="Review profiles, verify details and moderate the directory.">
      <button className="ad-btn ad-btn-primary" onClick={() => toast('Candidate invite link copied to clipboard.')}><Plus size={16} /> Invite candidate</button>
    </SectionHead>

    <section className="ad-card">
      <div className="ad-toolbar">
        <label className="ad-search"><Search size={17} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, role or location" /></label>
        <div className="ad-filter-group">
          {['All', 'Pending', 'Approved', 'Suspended'].map(f => <button key={f} className={filter === f ? 'is-active' : ''} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </div>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr><th>Candidate</th><th>Profession</th><th>Location</th><th>Expected</th><th>Profile</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{shown.map(c => <tr key={c.id}>
            <td><div className="ad-cell-person">{c.photo ? <img src={c.photo} alt="" className="ad-avatar" /> : <span className="ad-avatar ad-avatar-letter">{String(c.name || '?').charAt(0)}</span>}<div><strong>{c.name}</strong><small>Joined {c.joined}</small></div></div></td>
            <td>{c.role}</td><td>{c.place}</td><td>{money(c.salary)}</td>
            <td><div className="ad-progress"><span style={{ width: `${c.completion}%` }} /></div><small>{c.completion}% complete</small></td>
            <td><StatusPill status={c.status} /></td>
            <td><div className="ad-actions">
              <button title="Approve" className="ad-icon-btn ok" onClick={() => setStatus(c.id, 'Approved')}><Check size={15} /></button>
              <button title="Suspend" className="ad-icon-btn bad" onClick={() => setStatus(c.id, 'Suspended')}><XCircle size={15} /></button>
              <button title="View" className="ad-icon-btn" onClick={() => toast(`Opening ${c.name}'s full profile.`)}><Eye size={15} /></button>
            </div></td>
          </tr>)}</tbody>
        </table>
      </div>
      {!shown.length && <p className="ad-empty"><Inbox size={20} /> No candidates match this view.</p>}
    </section>
  </>;
}

function Companies({ list, setList, toast }) {
  const [q, setQ] = useState('');
  const shown = list.filter(c => `${c.name} ${c.sector} ${c.location}`.toLowerCase().includes(q.toLowerCase()));
  const setStatus = (id, status) => {
    setList(list.map(c => c.id === id ? { ...c, status } : c));
    adminApi.setCompanyStatus(id, status).then(() => toast(`Company ${status.toLowerCase()} and saved.`)).catch(() => toast('Updated locally — server sync failed.'));
  };

  return <>
    <SectionHead title="Companies" subtitle="Verify employers and manage their hiring accounts.">
      <button className="ad-btn ad-btn-primary" onClick={() => toast('Company onboarding form opened.')}><Plus size={16} /> Add company</button>
    </SectionHead>
    <section className="ad-card">
      <div className="ad-toolbar">
        <label className="ad-search"><Search size={17} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search company, sector or city" /></label>
      </div>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr><th>Company</th><th>Sector</th><th>Location</th><th>Circulars</th><th>Plan</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{shown.map(c => <tr key={c.id}>
            <td><div className="ad-cell-person"><span className="ad-avatar ad-avatar-letter">{c.name[0]}</span><strong>{c.name}</strong></div></td>
            <td>{c.sector}</td><td>{c.location}</td><td>{c.circulars}</td>
            <td><span className={`ad-pill ${c.plan === 'Top' ? 'ad-pill-info' : 'ad-pill-muted'}`}>{c.plan}</span></td>
            <td><StatusPill status={c.status} /></td>
            <td><div className="ad-actions">
              <button className="ad-icon-btn ok" title="Verify" onClick={() => setStatus(c.id, 'Verified')}><Check size={15} /></button>
              <button className="ad-icon-btn bad" title="Suspend" onClick={() => setStatus(c.id, 'Suspended')}><XCircle size={15} /></button>
            </div></td>
          </tr>)}</tbody>
        </table>
      </div>
      {!shown.length && <p className="ad-empty"><Inbox size={20} /> No companies match this search.</p>}
    </section>
  </>;
}

function Circulars({ list, setList, toast }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');
  const shown = list.filter(c => `${c.title} ${c.company} ${c.location}`.toLowerCase().includes(q.toLowerCase()) && (filter === 'All' || c.status === filter));
  const setStatus = (id, status) => {
    setList(list.map(c => c.id === id ? { ...c, status } : c));
    adminApi.setCircularStatus(id, status).then(() => toast(`Circular marked ${status.toLowerCase()} and saved.`)).catch(() => toast('Updated locally — server sync failed.'));
  };

  return <>
    <SectionHead title="Job Circulars" subtitle="Approve, reject and feature hiring circulars.">
      <button className="ad-btn ad-btn-primary" onClick={() => toast('New circular form opened.')}><Plus size={16} /> New circular</button>
    </SectionHead>
    <section className="ad-card">
      <div className="ad-toolbar">
        <label className="ad-search"><Search size={17} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search circular or company" /></label>
        <div className="ad-filter-group">
          {['All', 'Live', 'Pending', 'Expired'].map(f => <button key={f} className={filter === f ? 'is-active' : ''} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </div>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr><th>Circular</th><th>Company</th><th>Type</th><th>Salary</th><th>Applicants</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>{shown.map(c => <tr key={c.id}>
            <td><strong>{c.title}</strong><small>{c.category} · {c.location}</small></td>
            <td>{c.company}</td><td>{c.type}</td><td>{c.salary}</td><td>{c.applicants}</td>
            <td><StatusPill status={c.status} /></td>
            <td><div className="ad-actions">
              <button className="ad-icon-btn ok" title="Approve" onClick={() => setStatus(c.id, 'Live')}><Check size={15} /></button>
              <button className="ad-icon-btn bad" title="Reject" onClick={() => setStatus(c.id, 'Rejected')}><XCircle size={15} /></button>
              <button className="ad-icon-btn" title="Edit" onClick={() => toast('Circular editor opened.')}><Pencil size={15} /></button>
            </div></td>
          </tr>)}</tbody>
        </table>
      </div>
      {!shown.length && <p className="ad-empty"><Inbox size={20} /> No circulars match this view.</p>}
    </section>
  </>;
}

function Categories({ list, setList, toast }) {
  const [name, setName] = useState('');
  const add = (e) => { e.preventDefault(); if (!name.trim()) return; setList([...list, { name: name.trim(), count: 0 }]); setName(''); toast('Category added.'); };
  return <>
    <SectionHead title="Categories" subtitle="Manage the profession directory shown on the website.">
      <form className="ad-inline-form" onSubmit={add}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="New category name" />
        <button type="submit" className="ad-btn ad-btn-primary"><Plus size={16} /> Add</button>
      </form>
    </SectionHead>
    <div className="ad-cat-grid">
      {list.map((c, i) => <article className="ad-card ad-cat-card" key={c.name + i}>
        <div className="ad-cat-top"><span className="ad-cat-icon"><Tags size={18} /></span><span className="ad-pill ad-pill-muted">{c.count} profiles</span></div>
        <h3>{c.name}</h3>
        <div className="ad-actions">
          <button className="ad-icon-btn" title="Edit" onClick={() => toast('Category editor opened.')}><Pencil size={15} /></button>
          <button className="ad-icon-btn bad" title="Delete" onClick={() => { setList(list.filter(x => x !== c)); toast('Category removed.'); }}><Trash2 size={15} /></button>
        </div>
      </article>)}
    </div>
  </>;
}

function Payments({ list, toast }) {
  const paid = list.filter(p => p.status === 'Paid');
  const revenue = paid.reduce((s, p) => s + p.amount, 0);
  const pending = list.filter(p => p.status === 'Pending').length;

  return <>
    <SectionHead title="Payments" subtitle="Track profile publishing and circular purchases.">
      <button className="ad-btn ad-btn-ghost" onClick={() => toast('CSV export generated.')}><ArrowDown size={16} /> Export CSV</button>
    </SectionHead>
    <div className="ad-stat-grid ad-stat-grid-3">
      <article className="ad-stat"><p className="ad-stat-value">{money(revenue)}</p><p className="ad-stat-label">Collected revenue</p></article>
      <article className="ad-stat"><p className="ad-stat-value">{paid.length}</p><p className="ad-stat-label">Successful payments</p></article>
      <article className="ad-stat"><p className="ad-stat-value">{pending}</p><p className="ad-stat-label">Awaiting confirmation</p></article>
    </div>
    <section className="ad-card">
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead><tr><th>Transaction</th><th>Payer</th><th>Purpose</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>{list.map(p => <tr key={p.id}>
            <td><strong>{p.id}</strong></td><td>{p.payer}</td><td>{p.purpose}</td>
            <td><strong>{money(p.amount)}</strong></td><td>{p.method}</td>
            <td><StatusPill status={p.status} /></td><td>{p.date}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
  </>;
}

function Messages({ list, setList, toast }) {
  const [active, setActive] = useState(list[0]);
  useEffect(() => { setActive(current => list.find(m => m.id === current?.id) || list[0] || current); }, [list]);
  const open = (m) => {
    setActive(m);
    if (!m.unread) return;
    setList(list.map(x => x.id === m.id ? { ...x, unread: false } : x));
    adminApi.setMessageRead(m.id, false).catch(() => {});
  };
  const unread = list.filter(m => m.unread).length;

  return <>
    <SectionHead title="Messages" subtitle={`${unread} unread message${unread === 1 ? '' : 's'} from candidates and companies.`} />
    <div className="ad-messages">
      <section className="ad-card ad-msg-list">
        {list.map(m => <button key={m.id} className={`ad-msg-item ${active?.id === m.id ? 'is-active' : ''}`} onClick={() => open(m)}>
          <span className="ad-avatar ad-avatar-letter">{m.from[0]}</span>
          <span className="ad-msg-copy"><strong>{m.from}</strong><span>{m.subject}</span><small>{m.date}</small></span>
          {m.unread && <i className="ad-dot" />}
        </button>)}
      </section>
      <section className="ad-card ad-msg-detail">
        {active ? <>
          <div className="ad-card-head">
            <div><h2>{active.subject}</h2><p className="ad-card-sub">{active.from} · {active.email} · {active.date}</p></div>
          </div>
          <p className="ad-msg-body">{active.body}</p>
          <div className="ad-msg-actions">
            <button className="ad-btn ad-btn-primary" onClick={() => toast('Reply sent.')}><Mail size={16} /> Reply</button>
            <button className="ad-btn ad-btn-ghost" onClick={() => toast('Message archived.')}><Inbox size={16} /> Archive</button>
          </div>
        </> : <p className="ad-empty"><Inbox size={20} /> Select a message to read.</p>}
      </section>
    </div>
  </>;
}

function SettingsPage({ toast }) {
  const [form, setForm] = useState({
    site: 'JobsLagbe', email: 'jobslagbebd@gmail.com', phone: '01343662222',
    standard: '100', featured: '500', autoApprove: false, maintenance: false
  });
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  return <>
    <SectionHead title="Settings" subtitle="Platform configuration and pricing.">
      <button className="ad-btn ad-btn-primary" onClick={() => toast('Settings saved successfully.')}><Check size={16} /> Save changes</button>
    </SectionHead>
    <div className="ad-grid-2">
      <section className="ad-card">
        <div className="ad-card-head"><h2>General</h2></div>
        <div className="ad-form-grid">
          <label className="ad-field"><span>Site name</span><input value={form.site} onChange={set('site')} /></label>
          <label className="ad-field"><span>Support email</span><input value={form.email} onChange={set('email')} /></label>
          <label className="ad-field"><span>Support phone</span><input value={form.phone} onChange={set('phone')} /></label>
        </div>
      </section>
      <section className="ad-card">
        <div className="ad-card-head"><h2>Pricing (BDT)</h2></div>
        <div className="ad-form-grid">
          <label className="ad-field"><span>Standard circular</span><input value={form.standard} onChange={set('standard')} /></label>
          <label className="ad-field"><span>Featured circular</span><input value={form.featured} onChange={set('featured')} /></label>
        </div>
      </section>
    </div>
    <section className="ad-card">
      <div className="ad-card-head"><h2>Moderation</h2></div>
      <label className="ad-switch-row"><span><strong>Auto-approve verified companies</strong><small>Circulars from verified employers go live instantly.</small></span><input type="checkbox" checked={form.autoApprove} onChange={set('autoApprove')} /></label>
      <label className="ad-switch-row"><span><strong>Maintenance mode</strong><small>Temporarily hide public profile browsing.</small></span><input type="checkbox" checked={form.maintenance} onChange={set('maintenance')} /></label>
    </section>
  </>;
}

function AdminShell({ route, authed, onLogin, onLogout }) {
  const [sidebar, setSidebar] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [candidates, setCandidates] = useState(seedCandidates);
  const [companies, setCompanies] = useState(seedCompanies);
  const [circulars, setCirculars] = useState(seedCirculars);
  const [categories, setCategories] = useState(seedCategories);
  const [messages, setMessages] = useState(seedMessages);
  const [payments, setPayments] = useState(seedPayments);
  const [overview, setOverview] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toast = (msg) => setToastMsg(msg);
  const current = route || 'dashboard';
  const activeLabel = NAV_GROUPS.flatMap(g => g.items).find(i => i.key === current)?.label || 'Dashboard';

  useEffect(() => {
    if (!authed) return;
    const load = (promise, apply) => promise.then(data => apply(data)).catch(() => {});
    load(adminApi.candidates(), setCandidates);
    load(adminApi.companies(), setCompanies);
    load(adminApi.circulars(), setCirculars);
    load(adminApi.messages(), setMessages);
    load(adminApi.payments(), setPayments);
    load(adminApi.overview(), setOverview);
  }, [authed]);

  useEffect(() => {
    if (!toastMsg) return undefined;
    const timer = setTimeout(() => setToastMsg(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  useEffect(() => { setSidebar(false); }, [route]);

  if (!authed) return <Login onLogin={onLogin} />;

  const go = (key) => { window.location.hash = `#/admin/${key}`; };

  return <div className={`ad-shell ${collapsed ? 'is-collapsed' : ''}`}>
    <aside className={`ad-sidebar ${sidebar ? 'is-open' : ''}`}>
      <div className="ad-brand">
        <img src="/assets/jobs-lagbe-mark.jpeg" alt="" />
        <div className="ad-brand-text"><strong>JobsLagbe</strong><span>Admin Panel</span></div>
        <button className="ad-collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
        </button>
        <button className="ad-sidebar-close" onClick={() => setSidebar(false)} aria-label="Close menu"><X size={18} /></button>
      </div>
      <nav className="ad-nav">
        {NAV_GROUPS.map(group => <div className="ad-nav-group" key={group.label}>
          <span className="ad-nav-label">{group.label}</span>
          {group.items.map(({ key, label, icon: Icon }) => <button key={key} className={`ad-nav-item ${current === key ? 'is-active' : ''}`} onClick={() => go(key)} title={label} aria-label={label}>
            <Icon size={18} /><span>{label}</span>
            {key === 'messages' && messages.some(m => m.unread) && <i className="ad-nav-dot" />}
            {current === key && <ChevronRight size={15} className="ad-nav-caret" />}
          </button>)}
        </div>)}
      </nav>
      <div className="ad-sidebar-foot">
        <div className="ad-admin-user"><span className="ad-avatar ad-avatar-letter">A</span><div className="ad-admin-user-text"><strong>Admin User</strong><small>Super administrator</small></div></div>
        <button className="ad-logout" onClick={onLogout}><LogOut size={16} /> <span>Sign out</span></button>
      </div>
    </aside>
    {sidebar && <div className="ad-scrim" onClick={() => setSidebar(false)} />}

    <div className="ad-main">
      <header className="ad-topbar">
        <button className="ad-menu-btn" onClick={() => setSidebar(true)} aria-label="Open menu"><Menu size={20} /></button>
        <nav className="ad-breadcrumb"><span>Application</span><ChevronRight size={13} /><b>{activeLabel}</b></nav>
        <div className="ad-topbar-right">
          <label className="ad-topbar-search"><Search size={16} /><input placeholder="Search..." /></label>
          <button className="ad-topbar-icon" aria-label="Notifications" onClick={() => toast('You have 2 unread messages.')}><Bell size={18} /><i className="ad-notif-dot" /></button>
          <span className="ad-avatar ad-avatar-letter ad-topbar-avatar">A</span>
        </div>
      </header>

      <main className="ad-content">
        {current === 'dashboard' && <Dashboard candidates={candidates} circulars={circulars} payments={payments} overview={overview} go={go} />}
        {current === 'candidates' && <Candidates list={candidates} setList={setCandidates} toast={toast} />}
        {current === 'companies' && <Companies list={companies} setList={setCompanies} toast={toast} />}
        {current === 'circulars' && <Circulars list={circulars} setList={setCirculars} toast={toast} />}
        {current === 'categories' && <Categories list={categories} setList={setCategories} toast={toast} />}
        {current === 'payments' && <Payments list={seedPayments} toast={toast} />}
        {current === 'messages' && <Messages list={messages} setList={setMessages} toast={toast} />}
        {current === 'settings' && <SettingsPage toast={toast} />}
      </main>
      <footer className="ad-footer">© 2026 JobsLagbe Admin · Built for smooth platform operations</footer>
    </div>

    {toastMsg && <div className="ad-toast" role="status"><CheckCircle2 size={17} /><span>{toastMsg}</span><button onClick={() => setToastMsg('')} aria-label="Dismiss"><X size={15} /></button></div>}
  </div>;
}

export default function AdminPanel() {
  const [authed, setAuthed] = useState(() => !!getToken('admin'));
  const [route, setRoute] = useState('dashboard');

  const parse = () => {
    const h = window.location.hash;
    if (!h.startsWith('#/admin')) return 'dashboard';
    const part = h.slice('#/admin'.length).replace(/^\//, '');
    return part || 'dashboard';
  };

  useEffect(() => {
    setRoute(parse());
    const onHash = () => setRoute(parse());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!authed && window.location.hash !== '#/admin/login') {
      window.location.hash = '#/admin/login';
    }
    if (authed && parse() === 'login') {
      window.location.hash = '#/admin';
    }
  }, [authed]);

  const login = () => {
    setAuthed(true);
    window.location.hash = '#/admin';
  };
  const logout = () => {
    setStoredToken(null, 'admin');
    setAuthed(false);
    window.location.hash = '#/admin/login';
  };

  return <AdminShell route={route} authed={authed} onLogin={login} onLogout={logout} />;
}
