const USER_TOKEN = 'jl_user_token';
const ADMIN_TOKEN = 'jl_admin_token';

export const getToken = (kind = 'user') => localStorage.getItem(kind === 'admin' ? ADMIN_TOKEN : USER_TOKEN);
export const setToken = (token, kind = 'user') => {
  const key = kind === 'admin' ? ADMIN_TOKEN : USER_TOKEN;
  if (token) localStorage.setItem(key, token);
  else localStorage.removeItem(key);
};

export async function api(path, { method = 'GET', body, kind = 'user' } = {}) {
  const token = getToken(kind);
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error('Cannot reach the server. Please start the app with npm run dev.');
  }
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status}).`);
  return data;
}

export const authApi = {
  signup: (payload) => api('/auth/signup', { method: 'POST', body: payload }),
  signin: (payload) => api('/auth/signin', { method: 'POST', body: payload }),
  me: () => api('/auth/me'),
  signout: () => api('/auth/signout', { method: 'POST' })
};

export const profileApi = {
  get: () => api('/profile'),
  save: (payload) => api('/profile', { method: 'PUT', body: payload })
};

export const adminApi = {
  login: (payload) => api('/admin/login', { method: 'POST', body: payload, kind: 'admin' }),
  overview: () => api('/admin/overview', { kind: 'admin' }),
  candidates: () => api('/admin/candidates', { kind: 'admin' }),
  setCandidateStatus: (id, status) => api(`/admin/candidates/${id}`, { method: 'PATCH', body: { status }, kind: 'admin' }),
  companies: () => api('/admin/companies', { kind: 'admin' }),
  setCompanyStatus: (id, status) => api(`/admin/companies/${id}`, { method: 'PATCH', body: { status }, kind: 'admin' }),
  circulars: () => api('/admin/circulars', { kind: 'admin' }),
  setCircularStatus: (id, status) => api(`/admin/circulars/${id}`, { method: 'PATCH', body: { status }, kind: 'admin' }),
  payments: () => api('/admin/payments', { kind: 'admin' }),
  messages: () => api('/admin/messages', { kind: 'admin' }),
  setMessageRead: (id, unread) => api(`/admin/messages/${id}`, { method: 'PATCH', body: { unread }, kind: 'admin' })
};
