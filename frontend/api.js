const BASE_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');
const getUser  = () => JSON.parse(localStorage.getItem('user') || 'null');

// ── AUTH ──────────────────────────────────────────────
async function registerUser(name, email, phone, password, role) {
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password, role })
    });
    const data = await res.json();
    console.log('Register response:', data); // shows in console
    return data;
  } catch (err) {
    console.error('Register error:', err);
    return { success: false, message: 'Cannot connect to server. Is backend running?' };
  }
}

async function loginUser(email, password) {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log('Login response:', data);
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  } catch (err) {
    console.error('Login error:', err);
    return { success: false, message: 'Cannot connect to server. Is backend running?' };
  }
}

function logoutUser() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function getUser2() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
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
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      method: 'DELETE',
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
      method: 'DELETE',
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
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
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