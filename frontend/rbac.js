const API_BASE = 'http://localhost:5000/api';

function token() {
  return localStorage.getItem('rbac_token') || '';
}

function authHeaders(extra = {}) {
  return { Authorization: `Bearer ${token()}`, ...extra };
}

function getUser() {
  try { return JSON.parse(localStorage.getItem('rbac_user') || 'null'); }
  catch { return null; }
}

function normalizeRole(role) {
  if (role === 'farmer') return 'seller';
  if (role === 'buyer') return 'customer';
  return role;
}

function requireRole(expected) {
  const user = getUser();
  if (!user || !token()) {
    window.location.href = 'login.html';
    return null;
  }
  const role = normalizeRole(user.role);
  if (expected && role !== expected) {
    window.location.href = `${role}.html`;
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem('rbac_token');
  localStorage.removeItem('rbac_user');
  window.location.href = 'login.html';
}
