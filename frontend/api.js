// ═══════════════════════════════════════════════════
//  AgriMandi — API Layer (api.js)
//  Fixed: storage keys, login email format, sync routes
// ═══════════════════════════════════════════════════

const BASE_URL = 'http://localhost:5000/api';

// ── STORAGE HELPERS (unified keys) ───────────────────
const getToken = () => localStorage.getItem('am_token') || '';
const getUser  = () => JSON.parse(localStorage.getItem('am_user') || 'null');

// ── AUTH ──────────────────────────────────────────────
async function registerUser(name, emailIgnored, phone, password, role) {
  try {
    // Always derive email from phone — consistent format
    const email = `${phone}@agrimandi.in`;

    const res  = await fetch(`${BASE_URL}/auth/register`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, phone, password, role })
    });
    const data = await res.json();
    console.log('Register response:', data);

    if (data.success || data.token) {
      // Save with unified keys
      localStorage.setItem('am_token', data.token);
      localStorage.setItem('am_user',  JSON.stringify(data.user));
      // Sync to script.js globals
      if (typeof authToken   !== 'undefined') authToken   = data.token;
      if (typeof currentUser !== 'undefined') currentUser = data.user;
    }
    return data;
  } catch (err) {
    console.error('Register error:', err);
    return { success: false, message: 'Cannot connect to server. Is backend running?' };
  }
}

async function loginUser(phoneOrEmail, password) {
  try {
    // Accept phone number OR email — convert phone to email format
    const email = phoneOrEmail.includes('@')
      ? phoneOrEmail
      : `${phoneOrEmail}@agrimandi.in`;

    const res  = await fetch(`${BASE_URL}/auth/login`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log('Login response:', data);

    if (data.success || data.token) {
      // Save with unified keys
      localStorage.setItem('am_token', data.token);
      localStorage.setItem('am_user',  JSON.stringify(data.user));
      // Sync to script.js globals
      if (typeof authToken   !== 'undefined') authToken   = data.token;
      if (typeof currentUser !== 'undefined') currentUser = data.user;
    }
    return data;
  } catch (err) {
    console.error('Login error:', err);
    return { success: false, message: 'Cannot connect to server. Is backend running?' };
  }
}

function logoutUser() {
  localStorage.removeItem('am_token');
  localStorage.removeItem('am_user');
  // Sync to script.js globals
  if (typeof authToken   !== 'undefined') authToken   = '';
  if (typeof currentUser !== 'undefined') currentUser = null;
}

function getUser2() {
  return JSON.parse(localStorage.getItem('am_user') || 'null');
}

// ── PRODUCTS ──────────────────────────────────────────
async function getProducts(filters = '') {
  try {
    const res = await fetch(`${BASE_URL}/products?${filters}`);
    return res.json();
  } catch (err) {
    console.error('getProducts error:', err);
    return { success: false, products: [] };
  }
}

async function getFeaturedProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products/featured`);
    return res.json();
  } catch (err) {
    return { success: false, products: [] };
  }
}

async function getProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    return res.json();
  } catch (err) {
    return { success: false };
  }
}

async function createProduct(data) {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  } catch (err) {
    return { success: false, message: 'Server error' };
  }
}

// ── CART ──────────────────────────────────────────────
async function getCart() {
  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
  } catch (err) {
    return { success: false, cart: { items: [] } };
  }
}

async function addToCart(productId, quantity = 1) {
  try {
    const res = await fetch(`${BASE_URL}/cart/add`, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ productId, quantity })
    });
    return res.json();
  } catch (err) {
    return { success: false, message: 'Server error' };
  }
}

async function removeFromCart(productId) {
  try {
    const res = await fetch(`${BASE_URL}/cart/${productId}`, {
      method:  'DELETE',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
  } catch (err) {
    return { success: false };
  }
}

async function clearCart() {
  try {
    const res = await fetch(`${BASE_URL}/cart/clear`, {
      method:  'DELETE',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
  } catch (err) {
    return { success: false };
  }
}

// ── ORDERS ────────────────────────────────────────────
async function placeOrder(orderData) {
  try {
    const res = await fetch(`${BASE_URL}/orders`, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify(orderData)
    });
    return res.json();
  } catch (err) {
    return { success: false, message: 'Server error' };
  }
}

async function getMyOrders() {
  try {
    const res = await fetch(`${BASE_URL}/orders/my-orders`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
  } catch (err) {
    return { success: false, orders: [] };
  }
}

async function cancelOrder(orderId, reason) {
  try {
    const res = await fetch(`${BASE_URL}/orders/${orderId}/cancel`, {
      method:  'PUT',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ reason })
    });
    return res.json();
  } catch (err) {
    return { success: false };
  }
}

// ── REVIEWS ───────────────────────────────────────────
async function getProductReviews(productId) {
  try {
    const res = await fetch(`${BASE_URL}/reviews/product/${productId}`);
    return res.json();
  } catch (err) {
    return { success: false, reviews: [] };
  }
}
