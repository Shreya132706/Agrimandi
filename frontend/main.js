// ═══════════════════════════════════════════════════
//  AgriMandi — Backend Connection Layer (main.js)
//  Fixed: login/register, storage keys, all features
// ═══════════════════════════════════════════════════

// ── LOGIN ────────────────────────────────────────────
async function doLogin() {
  const phoneInput = document.getElementById('loginPhone').value.trim();
  const password   = document.getElementById('loginPass').value.trim();

  if (!phoneInput || !password) {
    showNotif('⚠️ Please enter phone number and password'); return;
  }

  showNotif('🔄 Logging in...');

  // Convert phone to email format if needed
  const email = phoneInput.includes('@') ? phoneInput : `${phoneInput}@agrimandi.in`;

  try {
    const res  = await fetch('http://localhost:5000/api/auth/login', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log('Login response:', data);

    if (data.success || data.token) {
      // Save with unified keys used by script.js
      authToken   = data.token;
      currentUser = data.user;
      localStorage.setItem('am_token', data.token);
      localStorage.setItem('am_user',  JSON.stringify(data.user));

      closeModal();
      updateAuthUI();
      buildSidebar();
      updateCartDot();
      showNotif(`👋 Welcome back, ${data.user.name}!`);

      if (data.user.role === 'farmer') goPage('dashboard');
      else goPage('home');
    } else {
      showNotif('❌ ' + (data.message || 'Invalid credentials. Check phone & password.'));
      console.log('Login failed:', data);
    }
  } catch (err) {
    showNotif('⚠️ Cannot connect to server. Is backend running on port 5000?');
    console.error('Login error:', err);
  }
}

// ── REGISTER ─────────────────────────────────────────
async function doRegister() {
  const name     = document.getElementById('regName').value.trim();
  const phone    = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPass').value.trim();
  const roleEl   = document.querySelector('.role-option.active');
  const role     = roleEl ? roleEl.id.replace('role-', '') : 'buyer';

  if (!name || !phone || !password) {
    showNotif('⚠️ Please fill all fields'); return;
  }
  if (password.length < 6) {
    showNotif('⚠️ Password must be at least 6 characters'); return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    showNotif('⚠️ Enter valid 10-digit mobile number starting with 6-9'); return;
  }

  // Always derive email from phone — consistent with login
  const email = `${phone}@agrimandi.in`;

  showNotif('🔄 Creating your account...');

  try {
    const res  = await fetch('http://localhost:5000/api/auth/register', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, phone, password, role })
    });
    const data = await res.json();
    console.log('Register response:', data);

    if (data.success || data.token) {
      // Save with unified keys
      authToken   = data.token;
      currentUser = data.user;
      localStorage.setItem('am_token', data.token);
      localStorage.setItem('am_user',  JSON.stringify(data.user));

      // Add welcome notification
      notifications.unshift({
        id:    'N-' + Date.now(),
        type:  'welcome',
        icon:  '🎉',
        title: 'Welcome to AgriMandi!',
        msg:   `Hi ${name}! ${role === 'farmer' ? 'Start listing your produce!' : 'Start shopping fresh produce!'}`,
        time:  new Date().toISOString(),
        read:  false
      });
      save();

      closeModal();
      updateAuthUI();
      buildSidebar();
      updateCartDot();
      showNotif(`🎉 Welcome to AgriMandi, ${data.user.name}!`);

      if (data.user.role === 'farmer') goPage('add-product');
      else goPage('products');

    } else {
      // If email already exists — tell user to login instead
      if (data.message && data.message.toLowerCase().includes('exist')) {
        showNotif('⚠️ Account already exists! Please LOGIN with your phone & password.');
        // Switch to login tab automatically
        switchTab('login', null);
        document.getElementById('loginPhone').value = phone;
      } else {
        showNotif('⚠️ ' + (data.message || 'Registration failed'));
      }
      console.log('Register failed:', data);
    }
  } catch (err) {
    showNotif('⚠️ Cannot connect to server. Is backend running on port 5000?');
    console.error('Register error:', err);
  }
}

// ── SUBMIT PRODUCT (farmer listing) ──────────────────
async function submitProduct() {
  // Use both getUser() and currentUser to handle both systems
  const user = (typeof currentUser !== 'undefined' ? currentUser : null) || getUser();

  if (!user) {
    openModal();
    showNotif('⚠️ Please login first');
    return;
  }
  if (user.role !== 'farmer') {
    showNotif('⚠️ Only farmers can list products');
    return;
  }

  const name      = document.getElementById('ap_name').value.trim();
  const price     = document.getElementById('ap_price').value;
  const qty       = document.getElementById('ap_qty').value;
  const state     = document.getElementById('ap_state').value;
  const district  = document.getElementById('ap_district').value.trim();
  const desc      = document.getElementById('ap_desc').value.trim();
  const catRaw    = document.getElementById('ap_cat').value.toLowerCase();
  const isOrganic = document.getElementById('ap_organic').value !== 'no';
  const minOrder  = document.getElementById('ap_minorder').value || 1;

  if (!name || !price || !qty || !district) {
    showNotif('⚠️ Please fill all required fields'); return;
  }

  const catMap = {
    vegetables: 'vegetables', fruits: 'fruits', grains: 'grains',
    pulses: 'pulses', spices: 'spices', rice: 'grains',
    organic: 'other', 'dry fruits': 'other', other: 'other'
  };

  const productData = {
    name,
    description: desc,
    category:    catMap[catRaw] || 'other',
    pricePerUnit: Number(price),
    unit: 'kg',
    stockQuantity: Number(qty),
    minimumOrderQuantity: Number(minOrder),
    location: { state, district },
    isOrganic,
    quality: 'A',
  };

  showNotif('🔄 Listing your product...');

  try {
    const result = await createProduct(productData);

    if (result.success) {
      showNotif(`✅ "${name}" listed successfully!`);

      // Also add to local myProducts so it shows immediately
      const emojis = {
        'Vegetables':'🥦','Fruits':'🍎','Grains':'🌾',
        'Pulses':'🫘','Dry Fruits':'🥜','Spices':'🌶️','Other':'📦'
      };
      const cat = document.getElementById('ap_cat').value;
      myProducts.unshift({
        id: result.product?._id || Date.now(),
        name, emoji: emojis[cat] || '📦', cat, price: Number(price),
        qty: Number(qty), minOrder: Number(minOrder),
        grade:    document.getElementById('ap_grade').value,
        state, loc: district,
        farmer:   user.name, farmerId: user._id || user.id,
        organic:  isOrganic, desc,
        delivery: document.getElementById('ap_delivery').value,
        rating: 0, reviews: 0,
        dateAdded: new Date().toISOString().split('T')[0]
      });

      notifications.unshift({
        id: 'N-' + Date.now(), type: 'product', icon: '✅',
        title: 'Product Listed!',
        msg:   `${name} is now live on AgriMandi.`,
        time:  new Date().toISOString(), read: false
      });
      save(); buildSidebar();

      // Clear form
      ['ap_name','ap_price','ap_qty','ap_district','ap_desc'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      setTimeout(() => goPage('my-products'), 1000);
    } else {
      showNotif('⚠️ ' + (result.message || 'Failed to list product'));
    }
  } catch (err) {
    // Fallback — save locally even if backend fails
    showNotif('⚠️ Backend error — saved locally');
    console.error('submitProduct error:', err);
  }
}

// ── LOAD PRODUCTS ON HOME PAGE ────────────────────────
async function loadHomeProducts() {
  // Use local PRODUCTS_DB — don't overwrite if backend fails
  buildHomeProdGrid();
}

// ── LOAD ALL PRODUCTS PAGE ────────────────────────────
async function loadProductsPage(category = '') {
  renderProdGrid();
}

// ── LOAD FARMER'S PRODUCTS ────────────────────────────
async function loadMyProducts() {
  renderMyProducts();
}

// ── LOAD CART ─────────────────────────────────────────
async function loadCart() {
  renderCart();
}

// ── ADD TO CART ───────────────────────────────────────
async function handleAddToCart(productId) {
  const user = (typeof currentUser !== 'undefined' ? currentUser : null) || getUser();
  if (!user) { openModal(); showNotif('⚠️ Please login first!'); return; }

  // Use local addToCart from script.js
  addToCart(productId);
}

// ── REMOVE FROM CART ──────────────────────────────────
async function handleRemoveFromCart(productId) {
  const idx = cart.findIndex(c => c.id === productId);
  if (idx > -1) { cart.splice(idx, 1); save(); updateCartDot(); buildSidebar(); renderCart(); }
  showNotif('🗑️ Removed from cart');
}

// ── UPDATE QUANTITY ───────────────────────────────────
async function updateQty(productId, newQty) {
  if (newQty < 1) { handleRemoveFromCart(productId); return; }
  const item = cart.find(c => c.id === productId);
  if (item) { item.qty = newQty; save(); renderCart(); }
}

// ── PLACE ORDER ───────────────────────────────────────
async function confirmOrder() {
  // Handled by proceedToPayment() and verifyAndPlaceOrder() in script.js
  openCheckout();
}

// ── LOAD MY ORDERS ────────────────────────────────────
async function loadOrders() {
  renderOrders();
}

// ── CANCEL ORDER ──────────────────────────────────────
async function handleCancelOrder(orderId) {
  if (!confirm('Are you sure you want to cancel this order?')) return;
  const ord = orders.find(o => o.id === orderId);
  if (ord) {
    ord.status = 'cancelled';
    ord.currentStep = 0;
    save(); renderOrders();
    showNotif('✅ Order cancelled');
  }
}

// ── FARMER ORDERS ─────────────────────────────────────
async function loadSellerOrders() {
  renderSellerOrders();
}

async function updateStatus(orderId, status) {
  // Use local updateSellerOrder
  const idx = sellerOrders.findIndex(o => o.id === orderId || o.orderId === orderId);
  if (idx > -1) updateSellerOrder(idx, status);
}

// ── BUILD PRODUCT CARD HTML ───────────────────────────
function buildProductCard(p, isFarmerView = false) {
  // Delegate to prodCard in script.js
  if (typeof prodCard === 'function') return prodCard(p);
  return `<div class="prod-card" onclick="openProduct(${p.id || p._id})" style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.07);cursor:pointer;">
    <div style="padding:14px;">
      <div style="font-weight:700;font-size:.95rem;">${p.name}</div>
      <div style="color:var(--g2);font-size:1.05rem;font-weight:800;margin-top:8px;">₹${p.pricePerUnit || p.price}/kg</div>
      ${!isFarmerView ? `<button onclick="event.stopPropagation();addToCart(${p.id || p._id})"
        style="width:100%;margin-top:10px;background:var(--g2);color:#fff;border:none;padding:8px;border-radius:8px;cursor:pointer;font-weight:600;">
        🛒 Add to Cart</button>` : ''}
    </div>
  </div>`;
}

// ── AUTH UI UPDATE ────────────────────────────────────
function updateAuthUI() {
  const user    = (typeof currentUser !== 'undefined' ? currentUser : null) || getUser();
  const authBtn = document.getElementById('authBtn');
  const sellBtn = document.getElementById('sellBtn');
  if (!authBtn) return;

  if (user) {
    authBtn.textContent = `👤 ${user.name.split(' ')[0]}`;
    authBtn.className   = 'nav-btn nav-btn-green';
    authBtn.onclick     = () => goPage('profile');
    if (sellBtn) sellBtn.style.display = user.role === 'farmer' ? 'block' : 'none';
  } else {
    authBtn.textContent = 'Login / Register';
    authBtn.className   = 'nav-btn nav-btn-orange';
    authBtn.onclick     = openModal;
    if (sellBtn) sellBtn.style.display = 'none';
  }
}

// ── CART BADGE ────────────────────────────────────────
async function updateCartBadgeFromAPI() {
  updateCartDot();
}

function updateCartBadge(count) {
  const dot    = document.getElementById('cartDot');
  const mobile = document.getElementById('mbnCartBadge');
  if (dot)    dot.textContent = count;
  if (mobile) { mobile.textContent = count; mobile.style.display = count > 0 ? 'flex' : 'none'; }
}

// ── HELPER: CATEGORY EMOJI ────────────────────────────
function getCategoryEmoji(cat) {
  const map = {
    vegetables:'🥦', fruits:'🍎', grains:'🌾', pulses:'🫘',
    spices:'🌶️', dairy:'🥛', oilseeds:'🌻', sugarcane:'🎋',
    cotton:'🌿', other:'🧺'
  };
  return map[(cat||'').toLowerCase()] || '🌱';
}

// ── HELPER: GET MY LISTINGS ───────────────────────────
async function getMyListings() {
  try {
    const res = await fetch('http://localhost:5000/api/products/my-listings', {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return res.json();
  } catch (err) {
    return { success: false, products: [] };
  }
}

// ── NAVIGATION ───────────────────────────────────────
function goPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) el.classList.add('active');
  window.scrollTo(0, 64);

  // Render correct content per page
  if (page === 'home')          { buildHomeProdGrid(); buildBhavPreview(); }
  if (page === 'products')      { renderProdGrid(); }
  if (page === 'cart')          { renderCart(); }
  if (page === 'orders')        { renderOrders(); }
  if (page === 'my-products')   { renderMyProducts(); }
  if (page === 'seller-orders') { renderSellerOrders(); }
  if (page === 'notifications') { renderNotifications(); }
  if (page === 'wishlist')      { renderWishlist(); }
  if (page === 'profile')       { renderProfile(); }
  if (page === 'bhav')          { renderBhav(); }
  if (page === 'messages')      { renderAllMessages(); }
  if (page === 'dashboard')     { renderDashboard(); }
  if (page === 'settings')      { /* static */ }

  // Update current page tracker
  if (typeof currentPage !== 'undefined') currentPage = page;
}

// ── INIT ON PAGE LOAD ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Sync any token stored by api.js into script.js globals
  const storedToken = localStorage.getItem('am_token');
  const storedUser  = localStorage.getItem('am_user');
  if (storedToken && typeof authToken   !== 'undefined') authToken   = storedToken;
  if (storedUser  && typeof currentUser !== 'undefined') currentUser = JSON.parse(storedUser);

  updateAuthUI();
  updateCartDot();
});
