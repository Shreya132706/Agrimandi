// ═══════════════════════════════════════════════════
//  AgriMandi — Backend Connection Layer (main.js)
//  Paste this file in your frontend folder
// ═══════════════════════════════════════════════════

// ── LOGIN ────────────────────────────────────────────
async function doLogin() {
  const email    = document.getElementById('loginPhone').value.trim();
  const password = document.getElementById('loginPass').value.trim();

  if (!email || !password) {
    showToast('Please enter email and password', 'error'); return;
  }

  showToast('Logging in...', 'info');

  const result = await loginUser(email, password);

  if (result.success) {
    showToast(`Welcome back, ${result.user.name}! 🎉`, 'success');
    closeModal();
    updateAuthUI();
    // Redirect based on role
    if (result.user.role === 'farmer') goPage('my-products');
    else goPage('products');
  } else {
    showToast(result.message || 'Login failed', 'error');
  }
}

// ── REGISTER ─────────────────────────────────────────
async function doRegister() {
  const name     = document.getElementById('regName').value.trim();
  const phone    = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPass').value.trim();
  const role     = document.querySelector('.role-option.active')?.id?.replace('role-', '') || 'buyer';

  // Validation
  if (!name || !phone || !password) {
    showToast('Please fill all fields', 'error'); return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters', 'error'); return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    showToast('Enter a valid 10-digit Indian mobile number starting with 6-9', 'error'); return;
  }

  // Create email from phone automatically
  const email = `${phone}@agrimandi.in`;

  showToast('Creating your account...', 'info');

  const result = await registerUser(name, email, phone, password, role);

  if (result.success) {
    showToast(`Welcome to AgriMandi, ${result.user.name}! 🌾`, 'success');
    closeModal();
    updateAuthUI();
    if (result.user.role === 'farmer') goPage('add-product');
    else goPage('products');
  } else {
    showToast(result.message || 'Registration failed', 'error');
  }
}

// ── SUBMIT PRODUCT (farmer listing) ──────────────────
async function submitProduct() {
  const user = getUser();
  if (!user) { openModal(); showToast('Please login first', 'error'); return; }
  if (user.role !== 'farmer') { showToast('Only farmers can list products', 'error'); return; }

  const name     = document.getElementById('ap_name').value.trim();
  const price    = document.getElementById('ap_price').value;
  const qty      = document.getElementById('ap_qty').value;
  const state    = document.getElementById('ap_state').value;
  const district = document.getElementById('ap_district').value.trim();
  const desc     = document.getElementById('ap_desc').value.trim();
  const catRaw   = document.getElementById('ap_cat').value.toLowerCase();
  const isOrganic= document.getElementById('ap_organic').value !== 'no';
  const minOrder = document.getElementById('ap_minorder').value || 1;

  if (!name || !price || !qty || !district) {
    showToast('Please fill all required fields', 'error'); return;
  }

  // Map frontend category to backend enum
  const catMap = {
    vegetables: 'vegetables', fruits: 'fruits', grains: 'grains',
    pulses: 'pulses', spices: 'spices', rice: 'grains',
    organic: 'other', 'dry fruits': 'other', other: 'other'
  };
  const category = catMap[catRaw] || 'other';

  const productData = {
    name, description: desc,
    category,
    pricePerUnit: Number(price),
    unit: 'kg',
    stockQuantity: Number(qty),
    minimumOrderQuantity: Number(minOrder),
    location: { state, district },
    isOrganic,
    quality: 'A',
  };

  showToast('Listing your product...', 'info');
  const result = await createProduct(productData);

  if (result.success) {
    showToast(`✅ "${name}" listed successfully!`, 'success');
    // Clear form
    ['ap_name','ap_price','ap_qty','ap_district','ap_desc'].forEach(id => {
      document.getElementById(id).value = '';
    });
    setTimeout(() => goPage('my-products'), 1500);
  } else {
    showToast(result.message || 'Failed to list product', 'error');
  }
}

// ── LOAD PRODUCTS ON HOME PAGE ────────────────────────
async function loadHomeProducts() {
  const result = await getProducts('limit=8&sortBy=newest');
  const grid = document.getElementById('homeProdGrid');
  if (!grid) return;

  if (!result.success || result.products.length === 0) {
    grid.innerHTML = '<p style="color:#888;text-align:center;padding:20px;">No products yet. <a onclick="goPage(\'add-product\')" style="cursor:pointer;color:var(--g2)">Be the first to list!</a></p>';
    return;
  }

  grid.innerHTML = result.products.map(p => buildProductCard(p)).join('');
}

// ── LOAD ALL PRODUCTS PAGE ────────────────────────────
async function loadProductsPage(category = '') {
  const search   = document.getElementById('prodSearchInput')?.value || '';
  const state    = document.getElementById('prodStateFilter')?.value || '';
  const sortVal  = document.getElementById('prodSortFilter')?.value || '';

  const sortMap  = { priceasc:'price_asc', pricedesc:'price_desc', newest:'newest', name:'newest' };
  const sortBy   = sortMap[sortVal] || 'newest';

  let filters = `sortBy=${sortBy}`;
  if (category) filters += `&category=${category}`;
  if (state)    filters += `&state=${state}`;
  if (search)   filters += `&search=${encodeURIComponent(search)}`;

  const result = await getProducts(filters);
  const grid   = document.getElementById('prodGrid');
  const count  = document.getElementById('prodResultCount');
  if (!grid) return;

  if (!result.success || result.products.length === 0) {
    grid.innerHTML = '<p style="color:#888;text-align:center;padding:40px;">No products found.</p>';
    if (count) count.textContent = '0 results';
    return;
  }

  if (count) count.textContent = `${result.total} results`;
  grid.innerHTML = result.products.map(p => buildProductCard(p)).join('');
}

// ── LOAD FARMER'S PRODUCTS ────────────────────────────
async function loadMyProducts() {
  const result = await getMyListings();
  const grid   = document.getElementById('myProductsGrid');
  if (!grid) return;

  if (!result.success || result.products.length === 0) {
    grid.innerHTML = '<p style="color:#888;text-align:center;padding:40px;">You haven\'t listed any products yet. <a onclick="goPage(\'add-product\')" style="cursor:pointer;color:var(--g2)">Add your first product →</a></p>';
    return;
  }

  grid.innerHTML = result.products.map(p => buildProductCard(p, true)).join('');
}

// ── LOAD CART ─────────────────────────────────────────
async function loadCart() {
  const user = getUser();
  const content = document.getElementById('cartContent');
  const subtitle = document.getElementById('cartSubtitle');
  if (!content) return;

  if (!user) {
    content.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:12px;">🛒</div>
        <h3>Please login to view your cart</h3>
        <button class="nav-btn nav-btn-orange" onclick="openModal()" style="margin-top:16px;">Login / Register</button>
      </div>`;
    return;
  }

  const result = await getCart();
  if (!result.success || result.cart.items.length === 0) {
    if (subtitle) subtitle.textContent = '0 items';
    content.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:12px;">🛒</div>
        <h3>Your cart is empty</h3>
        <button class="nav-btn nav-btn-green" onclick="goPage('products')" style="margin-top:16px;">Browse Products</button>
      </div>`;
    return;
  }

  const items     = result.cart.items;
  const total     = items.reduce((s, i) => s + i.priceAtAdd * i.quantity, 0);
  const transport = total > 5000 ? 0 : 150;
  const platform  = Math.round(total * 0.02);
  const grand     = total + transport + platform;

  if (subtitle) subtitle.textContent = `${items.length} item${items.length > 1 ? 's' : ''}`;

  content.innerHTML = `
    <div class="cart-layout" style="display:grid;grid-template-columns:1fr 320px;gap:24px;">
      <div>
        ${items.map(item => `
          <div class="cart-item" style="display:flex;gap:16px;align-items:center;background:#fff;border-radius:12px;padding:16px;margin-bottom:12px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
            <div style="flex:1;">
              <div style="font-weight:700;font-size:.95rem;">${item.product?.name || item.productName || 'Product'}</div>
              <div style="color:#888;font-size:.82rem;margin-top:2px;">₹${item.priceAtAdd} / kg</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <button onclick="updateQty('${item.product?._id}', ${item.quantity - 1})" style="width:28px;height:28px;border-radius:50%;border:1px solid #ddd;background:#f5f5f5;cursor:pointer;font-size:1rem;">−</button>
              <span style="font-weight:700;min-width:20px;text-align:center;">${item.quantity}</span>
              <button onclick="updateQty('${item.product?._id}', ${item.quantity + 1})" style="width:28px;height:28px;border-radius:50%;border:1px solid #ddd;background:#f5f5f5;cursor:pointer;font-size:1rem;">+</button>
            </div>
            <div style="font-weight:700;color:var(--g2);min-width:70px;text-align:right;">₹${item.priceAtAdd * item.quantity}</div>
            <button onclick="handleRemoveFromCart('${item.product?._id}')" style="background:none;border:none;color:#e74c3c;cursor:pointer;font-size:1.1rem;">🗑</button>
          </div>
        `).join('')}
      </div>
      <div style="background:#fff;border-radius:12px;padding:20px;box-shadow:0 2px 8px rgba(0,0,0,.06);height:fit-content;">
        <div style="font-weight:700;font-size:1rem;margin-bottom:16px;">Order Summary</div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:.9rem;"><span>Subtotal</span><span>₹${total}</span></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:.9rem;"><span>Transport</span><span>${transport === 0 ? '<span style="color:green">FREE</span>' : '₹' + transport}</span></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:.9rem;"><span>Platform Fee (2%)</span><span>₹${platform}</span></div>
        <div style="border-top:2px solid #f0f0f0;margin:12px 0;"></div>
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.05rem;"><span>Total</span><span style="color:var(--g2);">₹${grand}</span></div>
        ${total < 5000 ? `<div style="font-size:.75rem;color:#888;margin-top:6px;">Add ₹${5000 - total} more for free delivery</div>` : ''}
        <button class="modal-submit" style="width:100%;margin-top:16px;" onclick="openCheckout()">Proceed to Checkout →</button>
      </div>
    </div>`;

  // Update cart badge
  updateCartBadge(items.length);
}

// ── ADD TO CART ───────────────────────────────────────
async function handleAddToCart(productId) {
  const user = getUser();
  if (!user) { openModal(); showToast('Please login first!', 'error'); return; }

  const result = await addToCart(productId, 1);
  if (result.success) {
    showToast('✅ Added to cart!', 'success');
    updateCartBadgeFromAPI();
  } else {
    showToast(result.message || 'Failed to add', 'error');
  }
}

// ── REMOVE FROM CART ──────────────────────────────────
async function handleRemoveFromCart(productId) {
  const result = await removeFromCart(productId);
  if (result.success) { showToast('Removed from cart', 'info'); loadCart(); }
  else showToast(result.message, 'error');
}

// ── UPDATE QUANTITY ───────────────────────────────────
async function updateQty(productId, newQty) {
  if (newQty < 1) { handleRemoveFromCart(productId); return; }
  const res = await fetch(`http://localhost:5000/api/cart/update`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ productId, quantity: newQty })
  });
  const data = await res.json();
  if (data.success) loadCart();
}

// ── PLACE ORDER ───────────────────────────────────────
async function confirmOrder() {
  const name    = document.getElementById('co_name').value.trim();
  const phone   = document.getElementById('co_phone').value.trim();
  const addr    = document.getElementById('co_addr').value.trim();
  const city    = document.getElementById('co_city').value.trim();
  const pin     = document.getElementById('co_pin').value.trim();
  const payment = document.getElementById('co_payment').value;

  if (!name || !phone || !addr || !city || !pin) {
    showToast('Please fill all delivery details', 'error'); return;
  }

  const cartResult = await getCart();
  if (!cartResult.success || cartResult.cart.items.length === 0) {
    showToast('Your cart is empty', 'error'); return;
  }

  const payMap = { 'Cash on Delivery':'cod', 'UPI (pay on app)':'upi', 'Bank Transfer':'netbanking' };

  const orderData = {
    items: cartResult.cart.items.map(i => ({
      product: i.product._id, quantity: i.quantity
    })),
    deliveryAddress: { name, phone, street: addr, city, state: 'Maharashtra', pincode: pin },
    deliveryType: 'home_delivery',
    paymentMethod: payMap[payment] || 'cod',
  };

  showToast('Placing your order...', 'info');
  const result = await placeOrder(orderData);

  if (result.success) {
    closeCheckout();
    showToast(`🎉 Order #${result.order.orderNumber} placed successfully!`, 'success');
    setTimeout(() => goPage('orders'), 1500);
  } else {
    showToast(result.message || 'Order failed', 'error');
  }
}

// ── LOAD MY ORDERS ────────────────────────────────────
async function loadOrders() {
  const user    = getUser();
  const content = document.getElementById('ordersContent');
  if (!content) return;

  if (!user) {
    content.innerHTML = '<p style="text-align:center;padding:40px;">Please login to view orders.</p>';
    return;
  }

  const result = await getMyOrders();
  if (!result.success || result.orders.length === 0) {
    content.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:12px;">📦</div>
        <h3>No orders yet</h3>
        <button class="nav-btn nav-btn-green" onclick="goPage('products')" style="margin-top:16px;">Start Shopping</button>
      </div>`;
    return;
  }

  const statusColor = { pending:'#f59e0b', confirmed:'#3b82f6', processing:'#8b5cf6', dispatched:'#f97316', delivered:'#22c55e', cancelled:'#ef4444' };

  content.innerHTML = result.orders.map(order => `
    <div style="background:#fff;border-radius:12px;padding:20px;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <div>
          <div style="font-weight:700;">Order #${order.orderNumber}</div>
          <div style="color:#888;font-size:.8rem;">${new Date(order.createdAt).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</div>
        </div>
        <span style="background:${statusColor[order.status]}22;color:${statusColor[order.status]};padding:4px 12px;border-radius:20px;font-size:.8rem;font-weight:700;text-transform:capitalize;">${order.status}</span>
      </div>
      <div style="border-top:1px solid #f0f0f0;padding-top:12px;">
        ${order.items.map(i => `
          <div style="display:flex;justify-content:space-between;font-size:.88rem;margin-bottom:4px;">
            <span>${i.productName} × ${i.quantity} ${i.unit}</span>
            <span style="font-weight:600;">₹${i.totalPrice}</span>
          </div>`).join('')}
        <div style="border-top:1px dashed #e0e0e0;margin-top:8px;padding-top:8px;display:flex;justify-content:space-between;font-weight:800;">
          <span>Total</span><span style="color:var(--g2);">₹${order.totalAmount}</span>
        </div>
      </div>
      ${order.status === 'pending' || order.status === 'confirmed' ? `
        <button onclick="handleCancelOrder('${order._id}')" style="margin-top:12px;background:none;border:1px solid #ef4444;color:#ef4444;padding:6px 16px;border-radius:8px;cursor:pointer;font-size:.82rem;">Cancel Order</button>
      ` : ''}
    </div>
  `).join('');
}

// ── CANCEL ORDER ──────────────────────────────────────
async function handleCancelOrder(orderId) {
  if (!confirm('Are you sure you want to cancel this order?')) return;
  const result = await cancelOrder(orderId, 'Cancelled by buyer');
  if (result.success) { showToast('Order cancelled', 'info'); loadOrders(); }
  else showToast(result.message, 'error');
}

// ── FARMER ORDERS ─────────────────────────────────────
async function loadSellerOrders() {
  const content = document.getElementById('sellerOrdersContent');
  if (!content) return;

  const res  = await fetch(`http://localhost:5000/api/orders/farmer-orders`, {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  const result = await res.json();

  if (!result.success || result.orders.length === 0) {
    content.innerHTML = '<p style="text-align:center;padding:40px;color:#888;">No incoming orders yet.</p>';
    return;
  }

  content.innerHTML = result.orders.map(order => `
    <div style="background:#fff;border-radius:12px;padding:20px;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
        <div>
          <div style="font-weight:700;">Order #${order.orderNumber}</div>
          <div style="font-size:.82rem;color:#888;">Buyer: ${order.buyer?.name} · ${order.buyer?.phone}</div>
        </div>
        <span style="font-weight:700;color:var(--g2);">₹${order.totalAmount}</span>
      </div>
      ${order.items.map(i => `
        <div style="font-size:.88rem;color:#555;margin-bottom:2px;">• ${i.productName} × ${i.quantity} ${i.unit}</div>
      `).join('')}
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
        ${order.status === 'pending' ? `<button onclick="updateStatus('${order._id}','confirmed')" style="background:var(--g2);color:#fff;border:none;padding:6px 14px;border-radius:8px;cursor:pointer;font-size:.82rem;">✅ Confirm</button>` : ''}
        ${order.status === 'confirmed' ? `<button onclick="updateStatus('${order._id}','processing')" style="background:#3b82f6;color:#fff;border:none;padding:6px 14px;border-radius:8px;cursor:pointer;font-size:.82rem;">📦 Processing</button>` : ''}
        ${order.status === 'processing' ? `<button onclick="updateStatus('${order._id}','dispatched')" style="background:#f97316;color:#fff;border:none;padding:6px 14px;border-radius:8px;cursor:pointer;font-size:.82rem;">🚚 Dispatched</button>` : ''}
        ${order.status === 'dispatched' ? `<button onclick="updateStatus('${order._id}','delivered')" style="background:#22c55e;color:#fff;border:none;padding:6px 14px;border-radius:8px;cursor:pointer;font-size:.82rem;">✅ Delivered</button>` : ''}
        <span style="padding:6px 14px;border-radius:8px;background:#f5f5f5;font-size:.82rem;font-weight:600;text-transform:capitalize;">${order.status}</span>
      </div>
    </div>
  `).join('');
}

async function updateStatus(orderId, status) {
  const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ status })
  });
  const result = await res.json();
  if (result.success) { showToast(`Order marked as ${status}`, 'success'); loadSellerOrders(); }
  else showToast(result.message, 'error');
}

// ── BUILD PRODUCT CARD HTML ───────────────────────────
function buildProductCard(p, isFarmerView = false) {
  return `
    <div class="prod-card" style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.07);cursor:pointer;" onclick="goProductDetail('${p._id}')">
      <div style="background:linear-gradient(135deg,#e8f5e9,#f1f8e9);height:120px;display:flex;align-items:center;justify-content:center;font-size:3rem;">
        ${getCategoryEmoji(p.category)}
      </div>
      <div style="padding:14px;">
        <div style="font-weight:700;font-size:.95rem;margin-bottom:4px;">${p.name}</div>
        <div style="color:#888;font-size:.78rem;margin-bottom:8px;">${p.location?.district}, ${p.location?.state}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:1.05rem;font-weight:800;color:var(--g2);">₹${p.pricePerUnit}<span style="font-size:.72rem;color:#888;font-weight:400;">/${p.unit}</span></div>
          <span style="background:#e8f5e9;color:#2d7a3a;font-size:.7rem;padding:3px 8px;border-radius:20px;">${p.category}</span>
        </div>
        <div style="font-size:.76rem;color:#aaa;margin-top:4px;">Stock: ${p.stockQuantity} ${p.unit}</div>
        ${!isFarmerView ? `
          <button onclick="event.stopPropagation();handleAddToCart('${p._id}')"
            style="width:100%;margin-top:10px;background:var(--g2);color:#fff;border:none;padding:8px;border-radius:8px;cursor:pointer;font-weight:600;font-size:.85rem;">
            🛒 Add to Cart
          </button>` : `
          <div style="margin-top:8px;display:flex;gap:6px;">
            <span style="background:#e8f5e9;color:#2d7a3a;font-size:.72rem;padding:3px 8px;border-radius:20px;text-transform:capitalize;">${p.status}</span>
          </div>`}
      </div>
    </div>`;
}

// ── PRODUCT DETAIL PAGE ───────────────────────────────
async function goProductDetail(productId) {
  const result  = await getProduct(productId);
  const content = document.getElementById('productDetailContent');
  if (!result.success || !content) return;

  const p = result.product;
  content.innerHTML = `
    <div style="max-width:800px;margin:0 auto;">
      <button onclick="history.back()" style="background:none;border:none;color:var(--g2);cursor:pointer;font-size:.9rem;margin-bottom:16px;">← Back</button>
      <div style="background:#fff;border-radius:16px;padding:28px;box-shadow:0 2px 12px rgba(0,0,0,.07);">
        <div style="font-size:4rem;text-align:center;margin-bottom:16px;">${getCategoryEmoji(p.category)}</div>
        <h2 style="margin:0 0 4px;">${p.name}</h2>
        <div style="color:#888;font-size:.85rem;margin-bottom:16px;">📍 ${p.location?.district}, ${p.location?.state}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;">
          <div style="background:#f8fdf8;border-radius:10px;padding:12px;text-align:center;">
            <div style="font-size:1.3rem;font-weight:800;color:var(--g2);">₹${p.pricePerUnit}</div>
            <div style="font-size:.75rem;color:#888;">per ${p.unit}</div>
          </div>
          <div style="background:#f8fdf8;border-radius:10px;padding:12px;text-align:center;">
            <div style="font-size:1.1rem;font-weight:700;">${p.stockQuantity}</div>
            <div style="font-size:.75rem;color:#888;">${p.unit} available</div>
          </div>
          <div style="background:#f8fdf8;border-radius:10px;padding:12px;text-align:center;">
            <div style="font-size:1.1rem;font-weight:700;">${p.quality}</div>
            <div style="font-size:.75rem;color:#888;">Quality Grade</div>
          </div>
        </div>
        ${p.description ? `<p style="color:#555;line-height:1.6;margin-bottom:16px;">${p.description}</p>` : ''}
        <div style="background:#f5f5f5;border-radius:10px;padding:14px;margin-bottom:20px;">
          <div style="font-weight:700;margin-bottom:8px;">👨‍🌾 Farmer Details</div>
          <div style="font-size:.88rem;color:#555;">Name: <strong>${p.farmer?.name}</strong></div>
          <div style="font-size:.88rem;color:#555;margin-top:4px;">📞 ${p.farmer?.phone || 'Contact via platform'}</div>
        </div>
        <div style="display:flex;gap:12px;">
          <button onclick="handleAddToCart('${p._id}')"
            style="flex:1;background:var(--g2);color:#fff;border:none;padding:14px;border-radius:10px;cursor:pointer;font-weight:700;font-size:.95rem;">
            🛒 Add to Cart
          </button>
          <button onclick="handleAddToCart('${p._id}');setTimeout(()=>goPage('cart'),500)"
            style="flex:1;background:#f97316;color:#fff;border:none;padding:14px;border-radius:10px;cursor:pointer;font-weight:700;font-size:.95rem;">
            ⚡ Buy Now
          </button>
        </div>
      </div>
    </div>`;

  goPage('product-detail');
}

// ── AUTH UI UPDATE ────────────────────────────────────
function updateAuthUI() {
  const user    = getUser();
  const authBtn = document.getElementById('authBtn');
  const sellBtn = document.getElementById('sellBtn');
  if (!authBtn) return;

  if (user) {
    authBtn.textContent = `👤 ${user.name.split(' ')[0]}`;
    authBtn.onclick = () => goPage('profile');
    if (sellBtn && user.role !== 'farmer') sellBtn.style.display = 'none';
  } else {
    authBtn.textContent = 'Login / Register';
    authBtn.onclick = openModal;
  }
}

// ── CART BADGE ────────────────────────────────────────
async function updateCartBadgeFromAPI() {
  const user = getUser();
  if (!user) return;
  const result = await getCart();
  if (result.success) updateCartBadge(result.cart.items?.length || 0);
}

function updateCartBadge(count) {
  const dot    = document.getElementById('cartDot');
  const mobile = document.getElementById('mbnCartBadge');
  if (dot) dot.textContent = count;
  if (mobile) { mobile.textContent = count; mobile.style.display = count > 0 ? 'flex' : 'none'; }
}

// ── HELPER: CATEGORY EMOJI ────────────────────────────
function getCategoryEmoji(cat) {
  const map = { vegetables:'🥦', fruits:'🍎', grains:'🌾', pulses:'🫘', spices:'🌶️', dairy:'🥛', oilseeds:'🌻', sugarcane:'🎋', cotton:'🌿', other:'🧺' };
  return map[cat] || '🌱';
}

// ── HELPER: GET MY LISTINGS ───────────────────────────
async function getMyListings() {
  const res = await fetch(`http://localhost:5000/api/products/my-listings`, {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  return res.json();
}

// ── HOOK INTO EXISTING goPage FUNCTION ───────────────
// Override the page navigation to load data when needed
const _originalGoPage = typeof goPage === 'function' ? goPage : null;

function goPage(page) {
  // Show the correct page div
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);

  // Load data for specific pages
  if (page === 'home')          { loadHomeProducts(); }
  if (page === 'products')      { loadProductsPage(); }
  if (page === 'cart')          { loadCart(); }
  if (page === 'orders')        { loadOrders(); }
  if (page === 'my-products')   { loadMyProducts(); }
  if (page === 'seller-orders') { loadSellerOrders(); }
}

// ── INIT ON PAGE LOAD ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
  updateCartBadgeFromAPI();
  loadHomeProducts();
});
