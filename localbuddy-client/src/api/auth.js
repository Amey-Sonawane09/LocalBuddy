import api, { parseJwt } from './client';

export async function login({ email, password }) {
  const { data } = await api.post('/auth/login', { email, password });
  persistToken(data.token);
  return data;
}

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload);
  persistToken(data.token);
  return data;
}

export function persistToken(token) {
  localStorage.setItem('lb_token', token);
  const claims = parseJwt(token);
  const role = claims?.role || claims?.authorities?.[0] || '';
  const email = claims?.sub || claims?.subject || claims?.email || '';
  localStorage.setItem('lb_role', role);
  localStorage.setItem('lb_email', email);
}

export function logout() {
  localStorage.removeItem('lb_token');
  localStorage.removeItem('lb_role');
  localStorage.removeItem('lb_email');
}

export function getAuthState() {
  const token = localStorage.getItem('lb_token');
  const role = localStorage.getItem('lb_role');
  const email = localStorage.getItem('lb_email');
  return { token, role, email };
}


