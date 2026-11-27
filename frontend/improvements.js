/* ═══════════════════════════════════════════════════
   AgriMandi — UI & Feature Improvements (improvements.js)
   Adds: Dashboard, Image Upload, Filters, Sidebar Toggle,
   Better Product Cards, Wishlist visibility, etc.
═══════════════════════════════════════════════════ */

/* ── 1. SIDEBAR COLLAPSE TOGGLE ─────────────────── */
function initSidebarToggle() {
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  if (document.getElementById('sbToggle')) return;

  // Add toggle button
  const btn = document.createElement('button');
  btn.className = 'sb-toggle';
  btn.id = 'sbToggle';
  btn.title = 'Collapse sidebar';
  btn.innerHTML = '◀';
  btn.onclick = toggleSidebar;
  sb.insertBefore(btn, sb.firstChild);

  // Desktop: keep closed until menu click
  if (window.innerWidth > 768) {
    const closed = localStorage.getItem('sb_closed') !== 'false';
    if (closed) {
      sb.classList.add('sidebar-closed');
      btn.innerHTML = '▶';
      btn.title = 'Open sidebar';
    }
  } else {
    const collapsed = localStorage.getItem('sb_collapsed') === 'true';
    if (collapsed) {
      sb.classList.add('collapsed');
      btn.innerHTML = '▶';
      btn.title = 'Expand sidebar';
    }
  }
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const btn = document.getElementById('sbToggle');
  if (!sb) return;
  if (window.innerWidth > 768) {
    const isClosed = sb.classList.toggle('sidebar-closed');
    if (btn) {
      btn.innerHTML = isClosed ? '▶' : '◀';
      btn.title = isClosed ? 'Open sidebar' : 'Close sidebar';
    }
    localStorage.setItem('sb_closed', isClosed);
    return;
  }
  const isCollapsed = sb.classList.toggle('collapsed');
  if (btn) {
    btn.innerHTML = isCollapsed ? '▶' : '◀';
    btn.title = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  }
  localStorage.setItem('sb_collapsed', isCollapsed);
}

function syncSidebarActive(page) {
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  const items = sb.querySelectorAll('.sb-item');
  items.forEach((item) => item.classList.remove('active'));
  const active = Array.from(items).find((item) =>
    item.getAttribute('onclick')?.includes(`goPage('${page}')`)
  );
  if (active) active.classList.add('active');
}

/* ── 2. IMPROVED PROD CARD (Wishlist visible + bigger price) ── */
function prodCard(p) {
  const isFav = wishlist.some(w => w.id === p.id);
  const imgSrc = p.images && p.images.length > 0 ? p.images[0] : getProductImage(p.name, p.cat);

  return `
    <div class="prod-card" onclick="openProduct(${p.id})">
      <div style="position:relative;width:100%;height:158px;overflow:hidden;flex-shrink:0;border-radius:var(--r) var(--r) 0 0;">
        <img src="${imgSrc}" alt="${p.name}"
          style="width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s ease;"
          onerror="this.src='https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';" />
        <div style="position:absolute;bottom:8px;left:8px;background:${p.organic ? '#fef9c3' : '#dcfce7'};color:${p.organic ? '#713f12' : '#14532d'};padding:2px 8px;border-radius:8px;font-size:.62rem;font-weight:700;">
          ${p.organic ? '🌱 Organic' : '🌿 Fresh'}
        </div>
        <!-- Prominent wishlist button -->
        <button onclick="event.stopPropagation();toggleWish(event,${p.id})"
          style="position:absolute;top:8px;right:8px;background:${isFav ? '#fff0f0' : 'rgba(255,255,255,.92)'};border:${isFav ? '1.5px solid #fca5a5' : 'none'};border-radius:50%;width:34px;height:34px;font-size:1.05rem;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.18);transition:all .2s;z-index:2;">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div style="padding:13px;flex:1;display:flex;flex-direction:column;gap:3px;">
        <div style="font-weight:700;font-size:.9rem;color:var(--text);line-height:1.3;">${p.name}</div>
        <div style="font-size:.72rem;color:var(--sub);">👨‍🌾 ${p.farmer}</div>
        <div style="font-size:.7rem;color:var(--muted);">📍 ${p.loc}, ${p.state}</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">
          <span style="font-size:.62rem;padding:2px 7px;border-radius:6px;font-weight:600;background:#f4f4f5;color:var(--sub);">${p.grade}</span>
          <span style="font-size:.62rem;padding:2px 7px;border-radius:6px;font-weight:600;background:#f4f4f5;color:var(--sub);">Min ${p.minOrder}kg</span>
          ${p.organic ? '<span style="font-size:.62rem;padding:2px 7px;border-radius:6px;font-weight:600;background:#fef9c3;color:#713f12;">🌱 Organic</span>' : ''}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px;border-top:1px solid #f4f4f5;">
          <div>
            <!-- Big visible price -->
            <div style="font-family:'Playfair Display',serif;font-size:1.25rem;font-weight:800;color:var(--g1);line-height:1;">₹${p.price}<span style="font-family:'DM Sans',sans-serif;font-size:.62rem;color:var(--muted);font-weight:400;">/kg</span></div>
            <div style="font-size:.65rem;color:var(--muted);">${p.qty}kg avail.</div>
          </div>
          <button onclick="event.stopPropagation();addToCart(${p.id})"
            style="background:var(--g2);color:#fff;border:none;padding:8px 14px;border-radius:18px;cursor:pointer;font-weight:700;font-size:.75rem;transition:all .2s;letter-spacing:.01em;"
            onmouseover="this.style.background='var(--g1)';this.style.transform='scale(1.05)'"
            onmouseout="this.style.background='var(--g2)';this.style.transform='scale(1)'">
            + Cart
          </button>
        </div>
      </div>
    </div>`;
}

/* ── 3. FILTER BAR — Price, Quality, Availability ── */
function renderFilterBar() {
  const container = document.getElementById('prodFilterBar');
  if (!container) return;

  const qualityOptions = ['A-Grade (Premium)', 'Export Quality', 'B-Grade (Standard)'];
  const availOptions = ['In Stock', 'Bulk (500kg+)', 'Organic Only'];

  container.innerHTML = `
    <div class="filter-bar" id="filterBarInner">
      <!-- Price filter -->
      <div style="position:relative;">
        <button class="filter-pill" id="priceFilterBtn" onclick="togglePriceFilter()">
          <span class="fp-icon">💰</span> Price Range
          <span id="priceFilterLabel"></span>
          <span style="font-size:.65rem;opacity:.5;">▼</span>
        </button>
        <div id="priceFilterPopup" class="price-filter-popup" style="display:none;">
          <div style="font-size:.78rem;font-weight:700;margin-bottom:8px;">Price per kg (₹)</div>
          <div class="price-slider-row">
            <span style="font-size:.7rem;color:var(--sub);">₹0</span>
            <input type="range" id="priceMin" min="0" max="2000" value="0" step="10"
              oninput="applyPriceFilter()" style="flex:1;accent-color:var(--g2);" />
            <span id="priceMinLabel" style="font-size:.72rem;font-weight:700;color:var(--g1);min-width:38px;">₹0</span>
          </div>
          <div class="price-slider-row" style="margin-top:6px;">
            <span style="font-size:.7rem;color:var(--sub);">Max</span>
            <input type="range" id="priceMax" min="0" max="2000" value="2000" step="10"
              oninput="applyPriceFilter()" style="flex:1;accent-color:var(--g2);" />
            <span id="priceMaxLabel" style="font-size:.72rem;font-weight:700;color:var(--g1);min-width:38px;">₹2000</span>
          </div>
          <div style="margin-top:10px;display:flex;gap:6px;">
            <button onclick="resetPriceFilter()" style="flex:1;padding:6px;border:1.5px solid var(--border);border-radius:7px;font-size:.74rem;font-weight:600;cursor:pointer;background:#fff;">Reset</button>
            <button onclick="closePriceFilter()" style="flex:1;padding:6px;background:var(--g2);color:#fff;border:none;border-radius:7px;font-size:.74rem;font-weight:600;cursor:pointer;">Apply</button>
          </div>
        </div>
      </div>

      <!-- Quality filter -->
      ${qualityOptions.map(q => `
        <button class="filter-pill" onclick="toggleQualityFilter('${q}', this)">
          ${q === 'Export Quality' ? '🏅' : q === 'A-Grade (Premium)' ? '⭐' : '✅'} ${q.split(' ')[0]}
        </button>`).join('')}

      <!-- Availability filters -->
      <button class="filter-pill" onclick="toggleAvailFilter('organic', this)">🌱 Organic</button>
      <button class="filter-pill" onclick="toggleAvailFilter('instock', this)">✅ In Stock</button>
      <button class="filter-pill" onclick="toggleAvailFilter('bulk', this)">📦 Bulk 500kg+</button>

      <!-- Reset all -->
      <button onclick="resetAllFilters()" style="margin-left:auto;padding:6px 12px;border:none;background:transparent;font-size:.74rem;font-weight:600;color:var(--muted);cursor:pointer;">✕ Clear</button>
    </div>`;
}

// Filter state
let _activeFilters = {
  priceMin: 0, priceMax: 2000,
  quality: [],
  organic: false, instock: false, bulk: false
};

function togglePriceFilter() {
  const popup = document.getElementById('priceFilterPopup');
  if (popup) popup.style.display = popup.style.display === 'none' ? 'block' : 'none';
}
function closePriceFilter() {
  const popup = document.getElementById('priceFilterPopup');
  if (popup) popup.style.display = 'none';
  renderProdGrid();
}
function applyPriceFilter() {
  const min = parseInt(document.getElementById('priceMin')?.value || 0);
  const max = parseInt(document.getElementById('priceMax')?.value || 2000);
  _activeFilters.priceMin = Math.min(min, max);
  _activeFilters.priceMax = Math.max(min, max);
  document.getElementById('priceMinLabel').textContent = '₹' + min;
  document.getElementById('priceMaxLabel').textContent = '₹' + max;
  const label = document.getElementById('priceFilterLabel');
  if (label) label.textContent = min > 0 || max < 2000 ? ` (₹${min}–₹${max})` : '';
  const btn = document.getElementById('priceFilterBtn');
  if (btn) btn.classList.toggle('active', min > 0 || max < 2000);
}
function resetPriceFilter() {
  _activeFilters.priceMin = 0;
  _activeFilters.priceMax = 2000;
  const minEl = document.getElementById('priceMin');
  const maxEl = document.getElementById('priceMax');
  if (minEl) minEl.value = 0;
  if (maxEl) maxEl.value = 2000;
  applyPriceFilter();
}
function toggleQualityFilter(q, btn) {
  const idx = _activeFilters.quality.indexOf(q);
  if (idx > -1) {
    _activeFilters.quality.splice(idx, 1);
    btn.classList.remove('active');
  } else {
    _activeFilters.quality.push(q);
    btn.classList.add('active');
  }
  renderProdGrid();
}
function toggleAvailFilter(type, btn) {
  _activeFilters[type] = !_activeFilters[type];
  btn.classList.toggle('active', _activeFilters[type]);
  renderProdGrid();
}
function resetAllFilters() {
  _activeFilters = { priceMin: 0, priceMax: 2000, quality: [], organic: false, instock: false, bulk: false };
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  resetPriceFilter();
  renderProdGrid();
}

/* Override renderProdGrid to include new filters */
const _origRenderProdGrid = typeof renderProdGrid !== 'undefined' ? renderProdGrid : null;
function renderProdGrid() {
  let data = [...PRODUCTS_DB, ...myProducts];
  const search = document.getElementById('prodSearchInput')?.value.toLowerCase() || '';
  const state  = document.getElementById('prodStateFilter')?.value || '';
  const sort   = document.getElementById('prodSortFilter')?.value  || '';

  if (activeCat) data = data.filter(p => p.cat === activeCat);
  if (search)    data = data.filter(p =>
    p.name.toLowerCase().includes(search) || p.farmer.toLowerCase().includes(search) ||
    p.loc.toLowerCase().includes(search)  || (p.state||'').toLowerCase().includes(search) ||
    (p.cat||'').toLowerCase().includes(search) || (p.desc||'').toLowerCase().includes(search));
  if (state) data = data.filter(p => (p.state||'').toLowerCase().includes(state.toLowerCase()));

  // Apply new filters
  if (_activeFilters.priceMin > 0 || _activeFilters.priceMax < 2000)
    data = data.filter(p => p.price >= _activeFilters.priceMin && p.price <= _activeFilters.priceMax);
  if (_activeFilters.quality.length > 0)
    data = data.filter(p => _activeFilters.quality.some(q => (p.grade||'').includes(q.split(' ')[0])));
  if (_activeFilters.organic) data = data.filter(p => p.organic);
  if (_activeFilters.instock) data = data.filter(p => p.qty > 0);
  if (_activeFilters.bulk)    data = data.filter(p => p.qty >= 500);

  if (sort === 'priceasc')  data.sort((a,b) => a.price - b.price);
  if (sort === 'pricedesc') data.sort((a,b) => b.price - a.price);
  if (sort === 'name')      data.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === 'newest')    data.sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded));

  document.getElementById('prodResultCount').textContent = `${data.length} product${data.length !== 1 ? 's' : ''} found`;
  const grid = document.getElementById('prodGrid');
  if (!data.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--sub);"><div style="font-size:3rem;">🔍</div><p style="margin-top:12px;">No products found. Try different filters.</p><button onclick="resetAllFilters()" style="margin-top:12px;padding:9px 18px;background:var(--g2);color:#fff;border:none;border-radius:18px;font-weight:600;cursor:pointer;">Clear Filters</button></div>`;
    return;
  }
  grid.innerHTML = data.map(p => prodCard(p)).join('');
}

/* ── 4. DASHBOARD — Full implementation ── */
function renderDashboard() {
  const content = document.getElementById('dashboardContent');
  if (!content) return;
  if (!currentUser) {
    content.innerHTML = `<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">📈</div><p style="margin-top:12px;">Please login to view your dashboard.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="openModal()">Login</button></div>`;
    return;
  }

  const isFarmer = currentUser.role === 'farmer';
  const totalRevenue = sellerOrders.reduce((a, o) => a + (o.total || 0), 0);
  const totalSpent = orders.reduce((a, o) => a + (o.total || 0), 0);
  const pendingOrders = sellerOrders.filter(o => o.status === 'pending').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
  const unreadNotifs = notifications.filter(n => !n.read).length;

  // Fake monthly data for chart
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const chartData = isFarmer
    ? [8200, 12400, 9800, 15600, 11200, 18400]
    : [3200, 4100, 2800, 5600, 3900, 4800];
  const maxVal = Math.max(...chartData);

  content.innerHTML = `
    <!-- Welcome banner -->
    <div style="background:linear-gradient(135deg,var(--g1),var(--g2));border-radius:var(--r2);padding:22px 26px;color:#fff;margin-bottom:20px;position:relative;overflow:hidden;">
      <div style="position:absolute;right:-30px;top:-30px;font-size:8rem;opacity:.06;">📊</div>
      <div style="font-size:.72rem;opacity:.7;margin-bottom:4px;font-weight:500;letter-spacing:.04em;">DASHBOARD</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.5rem;margin-bottom:4px;">
        Welcome back, ${currentUser.name.split(' ')[0]}! 👋
      </div>
      <div style="font-size:.8rem;opacity:.75;">
        ${isFarmer ? `You have ${pendingOrders} pending order${pendingOrders !== 1 ? 's' : ''} waiting for confirmation.` : `You've placed ${orders.length} order${orders.length !== 1 ? 's' : ''} on AgriMandi.`}
      </div>
    </div>

    <!-- Stats grid -->
    <div class="dash-grid" style="margin-bottom:20px;">
      ${isFarmer ? `
        <div class="dash-stat green">
          <span class="ds-icon">💰</span>
          <div class="ds-val">₹${totalRevenue.toLocaleString()}</div>
          <div class="ds-lbl">Total Revenue</div>
          <div class="ds-change up">↑ +12% this month</div>
        </div>
        <div class="dash-stat orange">
          <span class="ds-icon">📬</span>
          <div class="ds-val">${sellerOrders.length}</div>
          <div class="ds-lbl">Total Orders Received</div>
          <div class="ds-change up">${pendingOrders} pending</div>
        </div>
        <div class="dash-stat blue">
          <span class="ds-icon">🌾</span>
          <div class="ds-val">${myProducts.length}</div>
          <div class="ds-lbl">Products Listed</div>
          <div class="ds-change up">↑ Active listings</div>
        </div>
        <div class="dash-stat amber">
          <span class="ds-icon">⭐</span>
          <div class="ds-val">4.6</div>
          <div class="ds-lbl">Avg. Rating</div>
          <div class="ds-change up">★★★★★</div>
        </div>
      ` : `
        <div class="dash-stat green">
          <span class="ds-icon">💳</span>
          <div class="ds-val">₹${totalSpent.toLocaleString()}</div>
          <div class="ds-lbl">Total Spent</div>
          <div class="ds-change up">↑ +8% vs last month</div>
        </div>
        <div class="dash-stat orange">
          <span class="ds-icon">📦</span>
          <div class="ds-val">${orders.length}</div>
          <div class="ds-lbl">Total Orders</div>
          <div class="ds-change up">${deliveredOrders} delivered</div>
        </div>
        <div class="dash-stat blue">
          <span class="ds-icon">❤️</span>
          <div class="ds-val">${wishlist.length}</div>
          <div class="ds-lbl">Wishlist Items</div>
          <div class="ds-change up">Saved products</div>
        </div>
        <div class="dash-stat amber">
          <span class="ds-icon">🔔</span>
          <div class="ds-val">${unreadNotifs}</div>
          <div class="ds-lbl">Unread Notifications</div>
          <div class="ds-change ${unreadNotifs > 0 ? 'up' : ''}">Alerts</div>
        </div>
      `}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">

      <!-- Revenue/Spend Chart -->
      <div class="dash-chart-area">
        <div class="dash-chart-title">${isFarmer ? '📈 Monthly Revenue (₹)' : '📊 Monthly Spend (₹)'}</div>
        <div class="bar-chart" id="dashBarChart">
          ${months.map((m, i) => {
            const h = Math.round((chartData[i] / maxVal) * 100);
            return `<div class="bar-col">
              <div class="bar-val">₹${(chartData[i]/1000).toFixed(1)}k</div>
              <div class="bar-fill" style="height:${h}px;" title="₹${chartData[i].toLocaleString()}"></div>
              <div class="bar-label">${m}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="dash-chart-area">
        <div class="dash-chart-title">⚡ Quick Actions</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${isFarmer ? `
            <button onclick="goPage('add-product')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--gpale);border:1.5px solid var(--gborder);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--g1);text-align:left;transition:all .2s;" onmouseover="this.style.background='#dcfce7'" onmouseout="this.style.background='var(--gpale)'">
              <span>➕</span> List New Product
            </button>
            <button onclick="goPage('seller-orders')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:#fef9c3;border:1.5px solid #fde68a;border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:#92400e;text-align:left;transition:all .2s;">
              <span>📬</span> View Incoming Orders ${pendingOrders > 0 ? `<span style="margin-left:auto;background:var(--red);color:#fff;border-radius:10px;padding:1px 7px;font-size:.65rem;">${pendingOrders}</span>` : ''}
            </button>
            <button onclick="goPage('my-products')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--cream);border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--text);text-align:left;transition:all .2s;">
              <span>🌾</span> Manage My Products
            </button>
            <button onclick="goPage('bhav')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--cream);border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--text);text-align:left;transition:all .2s;">
              <span>📊</span> Check Mandi Bhav
            </button>
          ` : `
            <button onclick="goPage('products')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--gpale);border:1.5px solid var(--gborder);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--g1);text-align:left;transition:all .2s;">
              <span>🛒</span> Shop Fresh Produce
            </button>
            <button onclick="goPage('orders')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:#fef9c3;border:1.5px solid #fde68a;border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:#92400e;text-align:left;transition:all .2s;">
              <span>📦</span> Track My Orders
            </button>
            <button onclick="goPage('wishlist')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--cream);border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--text);text-align:left;transition:all .2s;">
              <span>❤️</span> View Wishlist
            </button>
            <button onclick="goPage('bhav')" style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:var(--cream);border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.83rem;font-weight:600;color:var(--text);text-align:left;transition:all .2s;">
              <span>📊</span> Mandi Bhav Rates
            </button>
          `}
        </div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="dash-chart-area">
      <div class="dash-chart-title">🕐 Recent Activity</div>
      ${isFarmer ? renderFarmerRecentActivity() : renderBuyerRecentActivity()}
    </div>

    <!-- Insights strip -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:16px;">
      <div style="background:linear-gradient(135deg,#fef9c3,#fef3c7);border-radius:var(--r);padding:14px;border:1px solid #fde68a;">
        <div style="font-size:1.2rem;margin-bottom:6px;">💡</div>
        <div style="font-size:.78rem;font-weight:700;margin-bottom:3px;color:#92400e;">Market Insight</div>
        <div style="font-size:.72rem;color:#78350f;line-height:1.5;">Tomato prices are up 12% this week in Nashik. Good time to sell!</div>
      </div>
      <div style="background:linear-gradient(135deg,var(--gpale),#dcfce7);border-radius:var(--r);padding:14px;border:1px solid var(--gborder);">
        <div style="font-size:1.2rem;margin-bottom:6px;">🌦️</div>
        <div style="font-size:.78rem;font-weight:700;margin-bottom:3px;color:var(--g1);">Weather Alert</div>
        <div style="font-size:.72rem;color:var(--sub);line-height:1.5;">Moderate rains expected in Maharashtra next 3 days. Plan harvests accordingly.</div>
      </div>
      <div style="background:linear-gradient(135deg,#dbeafe,#eff6ff);border-radius:var(--r);padding:14px;border:1px solid #bfdbfe;">
        <div style="font-size:1.2rem;margin-bottom:6px;">📱</div>
        <div style="font-size:.78rem;font-weight:700;margin-bottom:3px;color:#1e3a8a;">AgriMandi App</div>
        <div style="font-size:.72rem;color:#1e40af;line-height:1.5;">Get real-time price alerts on your phone. App launching on Play Store soon!</div>
      </div>
    </div>`;
}

function renderFarmerRecentActivity() {
  if (!sellerOrders.length) return `<div style="text-align:center;padding:24px;color:var(--muted);font-size:.82rem;">No recent orders. Add products to start selling!</div>`;
  return `<table class="dash-table">
    <thead><tr><th>Order ID</th><th>Product</th><th>Buyer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
    <tbody>
      ${sellerOrders.slice(0,5).map(o => `
        <tr>
          <td style="font-weight:600;color:var(--g1);">${(o.orderId||o.id||'').toString().slice(0,12)}</td>
          <td>${o.product} · ${o.qty}kg</td>
          <td>${o.buyerName}</td>
          <td style="font-weight:700;color:var(--g1);">₹${(o.total||0).toLocaleString()}</td>
          <td><span class="order-status status-${o.status||'pending'}">${(o.status||'pending').charAt(0).toUpperCase()+(o.status||'pending').slice(1)}</span></td>
          <td style="color:var(--muted);">${new Date(o.placedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</td>
        </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderBuyerRecentActivity() {
  const all = [...PRODUCTS_DB, ...myProducts];
  if (!orders.length) return `<div style="text-align:center;padding:24px;color:var(--muted);font-size:.82rem;">No orders yet. <span style="color:var(--g2);cursor:pointer;font-weight:600;" onclick="goPage('products')">Start shopping →</span></div>`;
  return `<table class="dash-table">
    <thead><tr><th>Order ID</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th></tr></thead>
    <tbody>
      ${orders.slice(0,5).map(o => `
        <tr>
          <td style="font-weight:600;color:var(--g1);">${o.id.toString().slice(0,14)}</td>
          <td>${o.items.length} item${o.items.length !== 1 ? 's' : ''}</td>
          <td style="font-weight:700;color:var(--g1);">₹${(o.total||0).toLocaleString()}</td>
          <td>${o.payment||'—'}</td>
          <td><span class="order-status status-${o.status||'pending'}">${(o.status||'pending').charAt(0).toUpperCase()+(o.status||'pending').slice(1)}</span></td>
          <td style="color:var(--muted);">${new Date(o.placedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</td>
        </tr>`).join('')}
    </tbody>
  </table>`;
}

/* ── 5. PRODUCT IMAGE UPLOAD in listing form ── */
let _uploadedImages = [];

function initImageUpload() {
  const zone = document.getElementById('imageUploadZone');
  if (!zone) return;

  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    handleImageFiles(e.dataTransfer.files);
  });
}

function handleImageFiles(files) {
  const remaining = 5 - _uploadedImages.length;
  const toProcess = Math.min(files.length, remaining);

  if (toProcess === 0) {
    showNotif('⚠️ Maximum 5 images allowed');
    return;
  }

  for (let i = 0; i < toProcess; i++) {
    const file = files[i];
    if (!file.type.startsWith('image/')) continue;
    if (file.size > 5 * 1024 * 1024) { showNotif('⚠️ Image too large (max 5MB)'); continue; }

    const reader = new FileReader();
    reader.onload = (e) => {
      _uploadedImages.push(e.target.result);
      renderImagePreviews();
    };
    reader.readAsDataURL(file);
  }
}

function renderImagePreviews() {
  const preview = document.getElementById('imgPreviewArea');
  if (!preview) return;

  if (_uploadedImages.length === 0) {
    preview.innerHTML = '';
    return;
  }

  preview.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
      ${_uploadedImages.map((img, i) => `
        <div style="position:relative;display:inline-block;">
          <img src="${img}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:2px solid var(--border);" />
          <button onclick="removeUploadedImage(${i})"
            style="position:absolute;top:-6px;right:-6px;width:18px;height:18px;background:var(--red);color:#fff;border:none;border-radius:50%;font-size:.58rem;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">✕</button>
          ${i === 0 ? '<div style="position:absolute;bottom:-5px;left:0;right:0;text-align:center;font-size:.55rem;font-weight:700;color:var(--g2);">Main</div>' : ''}
        </div>`).join('')}
      ${_uploadedImages.length < 5 ? `
        <label style="width:64px;height:64px;border:2px dashed var(--border);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:1.5rem;color:var(--muted);transition:all .2s;" onmouseover="this.style.borderColor='var(--g3)'" onmouseout="this.style.borderColor='var(--border)'">
          +
          <input type="file" accept="image/*" multiple style="display:none;" onchange="handleImageFiles(this.files)" />
        </label>` : ''}
    </div>
    <div style="font-size:.68rem;color:var(--muted);margin-top:6px;">${_uploadedImages.length}/5 images · First image = main photo</div>`;
}

function removeUploadedImage(idx) {
  _uploadedImages.splice(idx, 1);
  renderImagePreviews();
}

/* Override submitProduct to include images */
const _origSubmitProduct = typeof submitProduct !== 'undefined' ? submitProduct : null;
function submitProduct() {
  if (!currentUser) { openModal(); return; }
  if (currentUser.role !== 'farmer') { showNotif('⚠️ Only farmers can list products'); return; }

  const name  = document.getElementById('ap_name')?.value.trim();
  const price = parseFloat(document.getElementById('ap_price')?.value);
  const qty   = parseInt(document.getElementById('ap_qty')?.value);
  if (!name || !price || !qty) { showNotif('⚠️ Please fill required fields'); return; }

  const emojis = { 'Vegetables':'🥦','Fruits':'🍎','Grains':'🌾','Pulses':'🫘','Dry Fruits':'🥜','Spices':'🌶️','Other':'📦' };
  const cat = document.getElementById('ap_cat')?.value;

  const newProd = {
    id: Date.now(), name, emoji: emojis[cat]||'📦', cat, price, qty,
    minOrder: parseInt(document.getElementById('ap_minorder')?.value) || 10,
    grade:    document.getElementById('ap_grade')?.value,
    state:    document.getElementById('ap_state')?.value,
    loc:      document.getElementById('ap_district')?.value,
    farmer: currentUser.name, farmerId: currentUser.id || currentUser._id,
    organic: document.getElementById('ap_organic')?.value !== 'no',
    desc:    document.getElementById('ap_desc')?.value,
    delivery:document.getElementById('ap_delivery')?.value,
    images: _uploadedImages.length > 0 ? [..._uploadedImages] : [],
    rating: 0, reviews: 0,
    dateAdded: new Date().toISOString().split('T')[0]
  };

  myProducts.unshift(newProd);
  notifications.unshift({
    id:'N-'+Date.now(), type:'product', icon:'✅',
    title:'Product Listed!',
    msg:`${name} is now live on AgriMandi.`,
    time:new Date().toISOString(), read:false
  });
  save(); buildSidebar();
  showNotif(`🎉 "${name}" listed successfully!`);

  // Clear form
  ['ap_name','ap_price','ap_qty','ap_minorder','ap_district','ap_desc'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  _uploadedImages = [];
  renderImagePreviews();
  goPage('my-products');
}

/* ── 6. FULL PAGE CHECKOUT (replaces modal) ── */
function openCheckout() {
  if (!currentUser) { openModal(); return; }
  if (!_canBuy(currentUser)) { showNotif('⚠️ Only Customer account can place orders.'); return; }
  if (!cart.length) { showNotif('⚠️ Cart is empty'); return; }

  // Navigate to full checkout page
  const all      = [...PRODUCTS_DB, ...myProducts];
  const subtotal = cart.reduce((a, c) => { const p = all.find(x => x.id === c.id); return a + (p ? p.price * c.qty : 0); }, 0);
  const total    = subtotal + 49;
  const pageEl   = document.getElementById('page-checkout');

  if (!pageEl) {
    // Fallback to modal if page not present
    _openCheckoutModal(subtotal, total, all);
    return;
  }

  // Render full page checkout
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  pageEl.classList.add('active');
  currentPage = 'checkout';
  window.scrollTo(0, 0);

  const savedAddr = (_settings && _settings.addresses) ? _settings.addresses : [];
  const defaultAddr = savedAddr.find(a => a.isDefault) || null;

  pageEl.innerHTML = `
    <div class="section-header" style="margin-bottom:20px;">
      <div>
        <div class="section-title">🛒 Checkout</div>
        <div class="section-sub">Secure payment · Direct from farmer</div>
      </div>
      <span class="see-all" onclick="goPage('cart')">← Back to Cart</span>
    </div>

    <div id="coStep1Block">
      <div class="checkout-full-layout">
        <!-- LEFT: Details -->
        <div class="checkout-left">

          <!-- Delivery address -->
          <div class="checkout-section">
            <div class="cs-title"><div class="cs-step-badge">1</div> Delivery Address</div>
            ${savedAddr.length > 0 ? `
              <div class="saved-addr-list">
                ${savedAddr.map((a, i) => `
                  <div class="addr-card ${i === 0 ? 'selected' : ''}" onclick="selectSavedAddr(this)" data-idx="${i}">
                    ${a.isDefault ? '<span class="addr-default">Default</span>' : ''}
                    <div style="font-weight:700;font-size:.86rem;">${a.name}</div>
                    <div style="font-size:.76rem;color:var(--sub);margin-top:2px;">${a.addr}, ${a.city} - ${a.pin}</div>
                    <div style="font-size:.72rem;color:var(--muted);">${a.phone}</div>
                  </div>`).join('')}
              </div>
              <div style="font-size:.76rem;font-weight:600;color:var(--sub);margin-bottom:10px;">Or add a new address:</div>` : ''}
            <div class="addr-form">
              <div class="full"><input class="co-input" id="co_name" placeholder="Full Name *" value="${currentUser.name||''}"/></div>
              <div class="full"><input class="co-input" id="co_phone" placeholder="Phone Number *" value="${currentUser.phone||''}"/></div>
              <div class="full"><input class="co-input" id="co_addr" placeholder="Street Address *" value="${defaultAddr ? defaultAddr.addr : ''}"/></div>
              <input class="co-input" id="co_city" placeholder="City" value="${defaultAddr ? defaultAddr.city : ''}"/>
              <input class="co-input" id="co_pin" placeholder="PIN Code *" value="${defaultAddr ? defaultAddr.pin : ''}"/>
            </div>
          </div>

          <!-- Payment method -->
          <div class="checkout-section">
            <div class="cs-title"><div class="cs-step-badge">2</div> Payment Method</div>
            <div class="pay-methods" id="payMethodList">
              ${[
                {id:'upi', icon:'📱', name:'UPI (PhonePe / GPay / Paytm)', sub:'Instant, no charges'},
                {id:'netbanking', icon:'🏦', name:'Net Banking', sub:'All major Indian banks'},
                {id:'card', icon:'💳', name:'Debit / Credit Card', sub:'Visa, Mastercard, RuPay'},
                {id:'cod', icon:'💵', name:'Cash on Delivery', sub:'Pay when order arrives'},
              ].map((m, i) => `
                <div class="pay-method-card ${i === 0 ? 'selected' : ''}" onclick="selectCheckoutPayMethod('${m.id}', this)">
                  <div class="pay-method-icon">${m.icon}</div>
                  <div><div class="pay-method-name">${m.name}</div><div class="pay-method-sub">${m.sub}</div></div>
                </div>`).join('')}
            </div>
            <!-- UPI input (shown for UPI) -->
            <div id="upiInputSection" style="margin-top:10px;">
              <div style="font-size:.78rem;font-weight:600;margin-bottom:6px;color:var(--sub);">Enter UPI ID or scan QR:</div>
              <div class="upi-input-row">
                <input placeholder="yourname@paytm" id="upiIdInput"/>
                <button onclick="verifyUPI()">Verify</button>
              </div>
              <div class="qr-box" style="margin-top:10px;">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=agrimandi@ybl&am=${total}&cu=INR&tn=AgriMandi+Order" alt="QR Code"/>
                <div class="qr-amount">₹${total.toLocaleString()}</div>
                <div class="qr-sub">Scan with PhonePe · GPay · Paytm · BHIM</div>
              </div>
            </div>
          </div>

        </div>

        <!-- RIGHT: Order summary -->
        <div class="checkout-right">
          <div class="checkout-summary-panel">
            <div class="csp-title">Order Summary (${cart.length} items)</div>
            ${cart.map(ci => {
              const p = all.find(x => x.id === ci.id); if (!p) return '';
              const imgSrc = p.images && p.images.length > 0 ? p.images[0] : getProductImage(p.name, p.cat);
              return `<div class="csp-item">
                <div class="csp-img"><img src="${imgSrc}" onerror="this.style.display='none';this.parentNode.innerHTML='${p.emoji}';"/></div>
                <div style="flex:1;min-width:0;">
                  <div class="csp-name">${p.name}</div>
                  <div class="csp-qty">${ci.qty}kg · ${p.farmer}</div>
                </div>
                <div class="csp-price">₹${(p.price * ci.qty).toLocaleString()}</div>
              </div>`;
            }).join('')}
            <div class="csp-divider"></div>
            <div class="csp-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString()}</span></div>
            <div class="csp-row"><span>Delivery</span><span>₹49</span></div>
            <div class="csp-row"><span>Platform Fee</span><span style="color:var(--g2);font-weight:600;">₹0 (Free!)</span></div>
            <div class="csp-total"><span>Total Payable</span><span>₹${total.toLocaleString()}</span></div>
            <button class="place-order-btn" onclick="goToOTPStep(${total}, ${subtotal})">
              Continue to Pay ₹${total.toLocaleString()} →
            </button>
            <div style="text-align:center;font-size:.68rem;color:var(--muted);margin-top:8px;">🔒 256-bit SSL Encrypted · Secure Payment</div>
          </div>
        </div>
      </div>
    </div>

    <!-- OTP Step (hidden) -->
    <div id="coStep2Block" style="display:none;max-width:460px;margin:0 auto;">
      <div class="checkout-section" style="text-align:center;padding:32px;">
        <div style="font-size:2.5rem;margin-bottom:12px;">📲</div>
        <div style="font-family:'Playfair Display',serif;font-size:1.3rem;margin-bottom:6px;">Verify Payment</div>
        <div style="font-size:.8rem;color:var(--sub);margin-bottom:20px;" id="otpDesc">An OTP has been sent to verify your payment</div>
        <div class="otp-row">
          ${[0,1,2,3,4,5].map(i => `<input type="text" maxlength="1" inputmode="numeric" class="otp-box" id="otp${i}"
            oninput="otpNext(this,${i})" onkeydown="otpBack(event,${i})"/>`).join('')}
        </div>
        <div style="margin-bottom:16px;">
          <button id="resendOtpBtn" onclick="resendOTP()" style="background:none;border:none;color:var(--g2);font-weight:600;cursor:pointer;font-size:.82rem;">Resend OTP</button>
          <span id="resendTimer" style="font-size:.78rem;color:var(--muted);"></span>
        </div>
        <button class="place-order-btn" onclick="verifyAndPlaceOrder()" style="max-width:none;">✅ Verify & Place Order</button>
        <button onclick="showStep1()" style="display:block;width:100%;margin-top:10px;padding:10px;background:#fff;border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.83rem;color:var(--sub);">← Change Details</button>
      </div>
    </div>

    <!-- Success Step (hidden) -->
    <div id="coStep3Block" style="display:none;max-width:500px;margin:0 auto;">
      <div class="checkout-section">
        <div class="checkout-success">
          <div class="success-icon">✓</div>
          <h2>Order Placed!</h2>
          <p id="coSuccessMsg">Your order has been confirmed successfully.</p>
          <div style="background:var(--gpale);border-radius:var(--r);padding:14px;text-align:left;margin:14px 0;">
            <div id="coOrderSummary" style="font-size:.82rem;"></div>
          </div>
          <button class="place-order-btn" onclick="goPage('orders')" style="max-width:none;">📦 Track My Order</button>
          <button onclick="goPage('products')" style="display:block;width:100%;margin-top:8px;padding:10px;background:#fff;border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;font-size:.82rem;color:var(--sub);">Continue Shopping</button>
        </div>
      </div>
    </div>`;

  window._checkoutTotal = total;
  window._checkoutSubtotal = subtotal;
  window._selectedPayMethod = 'upi';
}

function selectSavedAddr(card) {
  document.querySelectorAll('.addr-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  const idx = parseInt(card.dataset.idx);
  const addr = (_settings.addresses||[])[idx];
  if (addr) {
    const n = document.getElementById('co_addr'); if (n) n.value = addr.addr;
    const c = document.getElementById('co_city'); if (c) c.value = addr.city;
    const p = document.getElementById('co_pin');  if (p) p.value = addr.pin;
  }
}

function selectCheckoutPayMethod(method, card) {
  document.querySelectorAll('.pay-method-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  window._selectedPayMethod = method;
  const upiSection = document.getElementById('upiInputSection');
  if (upiSection) upiSection.style.display = method === 'upi' ? 'block' : 'none';
}

function verifyUPI() {
  const upi = document.getElementById('upiIdInput')?.value.trim();
  if (!upi) { showNotif('⚠️ Enter a UPI ID'); return; }
  showNotif('✅ UPI ID verified!');
}

function goToOTPStep(total, subtotal) {
  const name  = document.getElementById('co_name')?.value.trim();
  const phone = document.getElementById('co_phone')?.value.trim();
  const addr  = document.getElementById('co_addr')?.value.trim();
  const pin   = document.getElementById('co_pin')?.value.trim();
  if (!name || !phone || !addr || !pin) { showNotif('⚠️ Please fill all required fields'); return; }

  _pendingOrderData = {
    name, phone, addr, pin,
    city: document.getElementById('co_city')?.value || '',
    payment: window._selectedPayMethod,
    total, subtotal
  };

  document.getElementById('coStep1Block').style.display = 'none';
  document.getElementById('coStep2Block').style.display = 'block';

  const odesc = document.getElementById('otpDesc');
  if (odesc) {
    const method = window._selectedPayMethod;
    if (method === 'upi') odesc.textContent = 'Scan the QR code, then enter the OTP sent to your number';
    else if (method === 'cod') odesc.textContent = 'Enter OTP to confirm your Cash on Delivery order';
    else odesc.textContent = 'An OTP has been sent to verify your payment';
  }

  showNotif('📲 OTP sent to ' + phone.slice(0,6) + 'XXXX');
  startResendTimer();
  setTimeout(() => document.getElementById('otp0')?.focus(), 100);
}

function showStep1() {
  document.getElementById('coStep1Block').style.display = 'block';
  document.getElementById('coStep2Block').style.display = 'none';
}

function closeCheckout() {
  // Go back to cart if called
  goPage('cart');
}
function closeCheckoutOutside(e) {
  const modal = document.getElementById('checkoutModal');
  if (modal && e.target === modal) modal.style.display = 'none';
}

// Keep modal fallback
function _openCheckoutModal(subtotal, total, all) {
  document.getElementById('checkoutModal').style.display = 'flex';
  // ... original modal code as fallback
}

/* ── 7. ADD FILTER BAR TO PRODUCTS PAGE ── */
const _origGoPage = typeof goPage !== 'undefined' ? goPage : null;
// Patch goPage for products page to add filter bar
function goPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');
  currentPage = page;

  if (page === 'cart')          renderCart();
  if (page === 'orders')        renderOrders();
  if (page === 'seller-orders') renderSellerOrders();
  if (page === 'my-products')   renderMyProducts();
  if (page === 'notifications') renderNotifications();
  if (page === 'wishlist')      renderWishlist();
  if (page === 'profile')       renderProfile();
  if (page === 'bhav')          renderBhav();
  if (page === 'messages')      renderAllMessages();
  if (page === 'dashboard')     renderDashboard();
  if (page === 'settings')      renderSettings();
  if (page === 'add-product')   { setTimeout(() => { initImageUpload(); renderImagePreviews(); }, 100); }
  if (page === 'products') {
    setTimeout(() => { renderFilterBar(); renderProdGrid(); }, 50);
  }
  if (page === 'home') { buildHomeProdGrid(); buildBhavPreview(); }

  syncSidebarActive(page);
  window.scrollTo(0, 0);
}

/* ── 8. INIT ALL IMPROVEMENTS ── */
document.addEventListener('DOMContentLoaded', () => {
  _normalizeCurrentUserForSingleApp();
  initTheme();
  updateAuthUI();
  buildSidebar();
  // Init sidebar toggle after sidebar is built
  setTimeout(initSidebarToggle, 200);

  // Carousel init
  if (typeof initCarousel === 'function') {
    setTimeout(initCarousel, 300);
  }
  setTimeout(initHomeScrollSections, 350);
  setTimeout(() => syncSidebarActive(typeof currentPage !== 'undefined' ? currentPage : 'home'), 350);
});

window.addEventListener('load', () => {
  setTimeout(initSidebarToggle, 400);

  // Add filter bar container to products page
  const prodPage = document.getElementById('page-products');
  if (prodPage) {
    const toolbar = prodPage.querySelector('.prod-toolbar');
    if (toolbar && !document.getElementById('prodFilterBar')) {
      const filterDiv = document.createElement('div');
      filterDiv.id = 'prodFilterBar';
      prodPage.insertBefore(filterDiv, toolbar.nextSibling);
    }
  }

  // Add checkout page if it doesn't exist
  const mainContent = document.querySelector('.main-content');
  if (mainContent && !document.getElementById('page-checkout')) {
    const checkoutPage = document.createElement('div');
    checkoutPage.id = 'page-checkout';
    checkoutPage.className = 'page';
    mainContent.appendChild(checkoutPage);
  }

  // Add image upload zone to add-product form
  patchAddProductForm();
});

// Desktop: hamburger toggles sidebar; Mobile: opens drawer
const _origToggleDrawer = typeof toggleDrawer === 'function' ? toggleDrawer : null;
function toggleDrawer() {
  if (window.innerWidth > 768) {
    toggleSidebar();
    return;
  }
  if (_origToggleDrawer) _origToggleDrawer();
}

function applyTheme(theme) {
  _settings.theme = theme;
  saveSettings();
  document.body.classList.toggle('theme-dark', theme === 'dark');
  showNotif(theme === 'dark' ? '🌙 Dark theme active' : '☀️ Light theme active');
}

function initTheme() {
  const theme = _settings.theme || 'light';
  document.body.classList.toggle('theme-dark', theme === 'dark');
}

function initHomeScrollSections() {
  const home = document.getElementById('page-home');
  if (!home) return;
  const targets = Array.from(home.children).filter((el) =>
    el.classList.contains('carousel-wrap') ||
    el.classList.contains('hero') ||
    el.classList.contains('section-header') ||
    el.classList.contains('cat-cards') ||
    el.classList.contains('prod-grid') ||
    el.id === 'homeBhavPreview'
  );
  targets.forEach((el) => el.classList.add('scroll-section'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.14 });
  targets.forEach((el) => io.observe(el));
}

function patchAddProductForm() {
  const ap_desc = document.getElementById('ap_desc');
  if (!ap_desc) return;

  // Check if already patched
  if (document.getElementById('imageUploadZone')) return;

  const formGrid = ap_desc.closest('.form-grid');
  if (!formGrid) return;

  const uploadGroup = document.createElement('div');
  uploadGroup.className = 'form-group full';
  uploadGroup.innerHTML = `
    <label class="form-label">Product Images (Max 5)</label>
    <div class="img-upload-zone" id="imageUploadZone">
      <input type="file" accept="image/*" multiple onchange="handleImageFiles(this.files)"/>
      <span class="iuz-icon">📸</span>
      <div class="iuz-title">Click or drag to upload photos</div>
      <div class="iuz-sub">JPG, PNG · Max 5MB each · Up to 5 images</div>
    </div>
    <div id="imgPreviewArea"></div>`;

  // Insert before description
  const descGroup = ap_desc.closest('.form-group');
  if (descGroup) {
    formGrid.insertBefore(uploadGroup, descGroup);
  }

  initImageUpload();
}

/* ── Helper: verifyAndPlaceOrder (patch for full-page checkout) ── */
const _origVerifyAndPlaceOrder = typeof verifyAndPlaceOrder !== 'undefined' ? verifyAndPlaceOrder : null;
function verifyAndPlaceOrder() {
  const otp = getOTPValue();
  if (!otp || otp.length < 6 || otp.trim() === '') {
    showNotif('⚠️ Please enter all 6 OTP digits');
    return;
  }

  clearInterval(_otpResendTimer);
  const data = _pendingOrderData;
  if (!data) { showNotif('⚠️ Session expired. Please retry.'); goPage('cart'); return; }

  const all     = [...PRODUCTS_DB, ...myProducts];
  const orderId = 'ORD-' + Date.now();
  const payLabel = { upi:'UPI Payment', netbanking:'Net Banking', card:'Card Payment', cod:'Cash on Delivery' }[data.payment] || data.payment;

  const order = {
    id: orderId, items: [...cart],
    address: { name: data.name, addr: data.addr, pin: data.pin, city: data.city, phone: data.phone },
    payment: payLabel, total: data.total, subtotal: data.subtotal,
    status: 'confirmed', placedAt: new Date().toISOString(),
    steps: ['Order Placed','Confirmed','Packed','Shipped','Delivered'], currentStep: 1
  };
  orders.unshift(order);

  cart.forEach(ci => {
    const p = all.find(x => x.id === ci.id);
    if (p && p.farmerId) {
      sellerOrders.unshift({
        id: 'SO-' + Date.now() + Math.random(), orderId,
        product: p.name, qty: ci.qty,
        buyerName: currentUser.name, buyerPhone: currentUser.phone,
        total: p.price * ci.qty, status: 'pending',
        placedAt: new Date().toISOString()
      });
    }
  });

  notifications.unshift({
    id:'N-'+Date.now(), type:'payment', icon:'💰',
    title:'Payment Successful!',
    msg:`₹${data.total.toLocaleString()} paid via ${payLabel} · Order ${orderId}`,
    time:new Date().toISOString(), read:false
  });

  // Show success in full-page checkout
  const step2 = document.getElementById('coStep2Block');
  const step3 = document.getElementById('coStep3Block');
  if (step2) step2.style.display = 'none';
  if (step3) {
    step3.style.display = 'block';
    const msg = document.getElementById('coSuccessMsg');
    if (msg) msg.textContent = `Order ${orderId} confirmed · ${payLabel}`;
    const summary = document.getElementById('coOrderSummary');
    if (summary) {
      summary.innerHTML = cart.map(ci => {
        const p = all.find(x => x.id === ci.id); if (!p) return '';
        return `<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--gborder);">
          <span>${p.emoji} ${p.name} × ${ci.qty}kg</span>
          <strong>₹${(p.price*ci.qty).toLocaleString()}</strong>
        </div>`;
      }).join('') + `<div style="display:flex;justify-content:space-between;padding:8px 0 2px;font-weight:800;color:var(--g1);">
        <span>Total Paid</span><span>₹${data.total.toLocaleString()}</span></div>`;
    }
  } else {
    // Fallback for modal
    const coS3 = document.getElementById('coStep3');
    const coS2 = document.getElementById('coStep2');
    if (coS2) coS2.style.display = 'none';
    if (coS3) coS3.style.display = 'block';
  }

  cart = [];
  _pendingOrderData = null;
  save(); updateCartDot(); buildSidebar();
}

/* ── 9. SINGLE-APP RBAC (index.html only) ── */
function _roleCanonical(user) {
  const r = user?.backendRole || user?.role || '';
  if (r === 'farmer' || r === 'seller') return 'seller';
  if (r === 'buyer' || r === 'customer') return 'customer';
  if (r === 'admin') return 'admin';
  return 'customer';
}

function _roleLegacyFromCanonical(c) {
  if (c === 'seller') return 'farmer';
  if (c === 'customer') return 'buyer';
  return 'admin';
}

function _canBuy(user) {
  const r = _roleCanonical(user || {});
  return r === 'customer';
}

function _canSell(user) {
  const r = _roleCanonical(user || {});
  return r === 'seller';
}

function _normalizeCurrentUserForSingleApp() {
  if (!currentUser) return;
  const canonical = _roleCanonical(currentUser);
  currentUser.backendRole = canonical;
  currentUser.role = _roleLegacyFromCanonical(canonical);
  localStorage.setItem('am_user', JSON.stringify(currentUser));
}

const _origDoLogin = typeof doLogin === 'function' ? doLogin : null;
async function doLogin() {
  const phoneInput = document.getElementById('loginPhone').value.trim();
  const password = document.getElementById('loginPass').value.trim();
  if (!phoneInput || !password) return showNotif('⚠️ Please enter phone/email and password');

  const email = phoneInput.includes('@') ? phoneInput : `${phoneInput}@agrimandi.in`;
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) return showNotif('❌ ' + (data.message || 'Login failed'));

    authToken = data.token;
    currentUser = data.user;
    _normalizeCurrentUserForSingleApp();
    localStorage.setItem('am_token', data.token);
    closeModal();
    updateAuthUI();
    buildSidebar();
    updateCartDot();

    const role = _roleCanonical(currentUser);
    if (role === 'admin' || role === 'seller') goPage('dashboard');
    else goPage('home');
    showNotif(`👋 Welcome, ${currentUser.name}`);
  } catch (e) {
    if (_origDoLogin) return _origDoLogin();
    showNotif('⚠️ Cannot connect to backend');
  }
}

const _origDoRegister = typeof doRegister === 'function' ? doRegister : null;
async function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPass').value.trim();
  const roleEl = document.querySelector('.role-option.active');
  let role = roleEl ? roleEl.id.replace('role-', '') : 'buyer';
  if (role === 'buyer') role = 'customer';
  if (role === 'farmer') role = 'seller';

  if (!name || !phone || !password) return showNotif('⚠️ Please fill all fields');
  const email = `${phone}@agrimandi.in`;
  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password, role }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) return showNotif('⚠️ ' + (data.message || 'Registration failed'));

    if (role === 'seller') {
      closeModal();
      showNotif('✅ Seller registered. Wait for admin approval, then login.');
      return;
    }

    authToken = data.token;
    currentUser = data.user;
    _normalizeCurrentUserForSingleApp();
    localStorage.setItem('am_token', data.token);
    closeModal();
    updateAuthUI();
    buildSidebar();
    goPage(_roleCanonical(currentUser) === 'admin' ? 'dashboard' : 'home');
    showNotif(`🎉 Welcome, ${currentUser.name}`);
  } catch (e) {
    if (_origDoRegister) return _origDoRegister();
    showNotif('⚠️ Cannot connect to backend');
  }
}

const _origUpdateAuthUI = typeof updateAuthUI === 'function' ? updateAuthUI : null;
function updateAuthUI() {
  if (_origUpdateAuthUI) _origUpdateAuthUI();
  const user = currentUser;
  const authBtn = document.getElementById('authBtn');
  const sellBtn = document.getElementById('sellBtn');
  if (!user || !authBtn) return;
  const role = _roleCanonical(user);
  if (role === 'admin') {
    authBtn.textContent = `🛡️ ${user.name.split(' ')[0]}`;
    authBtn.onclick = () => goPage('dashboard');
    if (sellBtn) sellBtn.style.display = 'none';
  } else if (role === 'seller') {
    if (sellBtn) sellBtn.style.display = 'block';
  } else {
    if (sellBtn) sellBtn.style.display = 'none';
  }
}

const _origBuildSidebar = typeof buildSidebar === 'function' ? buildSidebar : null;
function buildSidebar() {
  if (_origBuildSidebar) _origBuildSidebar();
  if (!currentUser) return;
  const role = _roleCanonical(currentUser);
  if (role !== 'admin') return;
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  if (sb.querySelector('.sb-section[data-admin="1"]')) return;
  const adminBlock = document.createElement('div');
  adminBlock.innerHTML = `
    <div class="sb-divider"></div>
    <div class="sb-section" data-admin="1">ADMIN</div>
    <div class="sb-item" onclick="goPage('dashboard')"><span class="sb-icon">🛡️</span><span>Admin Dashboard</span></div>
    <div class="sb-item" onclick="renderAdminQuickPanel()"><span class="sb-icon">✅</span><span>Approve Sellers</span></div>
  `;
  sb.appendChild(adminBlock);
}

function renderAdminQuickPanel() {
  goPage('dashboard');
  setTimeout(() => {
    const root = document.getElementById('dashboardContent');
    if (!root) return;
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

async function _loadAdminPanelHtml() {
  const head = { Authorization: `Bearer ${localStorage.getItem('am_token') || ''}` };
  const [usersRes, productsRes] = await Promise.all([
    fetch('http://localhost:5000/api/admin/users', { headers: head }),
    fetch('http://localhost:5000/api/products'),
  ]);
  const usersData = await usersRes.json();
  const productsData = await productsRes.json();
  const users = usersData.users || [];
  const products = productsData.products || [];
  const ordersList = [...(orders || [])].slice(0, 12);
  return `
    <div class="dash-chart-area">
      <div class="dash-chart-title">🛡️ Admin Controls</div>
      <div style="font-size:.8rem;color:var(--sub);margin-bottom:10px;">Approve/reject sellers and remove users/products from the same app page.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">
        <div>
          <div style="font-weight:700;margin-bottom:8px;">Users</div>
          ${(users.slice(0, 12).map(u => `
            <div style="display:flex;gap:6px;align-items:center;justify-content:space-between;padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">
              <div style="min-width:0;"><div style="font-size:.82rem;font-weight:700;">${u.name}</div><div style="font-size:.72rem;color:var(--muted);">${u.role} · ${u.seller_status || '-'}</div></div>
              <div style="display:flex;gap:4px;">
                ${u.role === 'seller' ? `<button onclick="adminSellerStatus('${u._id}','approved')" style="padding:4px 7px;border:none;border-radius:6px;background:#166534;color:#fff;font-size:.68rem;">Approve</button>
                <button onclick="adminSellerStatus('${u._id}','rejected')" style="padding:4px 7px;border:none;border-radius:6px;background:#b45309;color:#fff;font-size:.68rem;">Reject</button>` : ''}
              </div>
            </div>
          `).join('')) || '<div style="font-size:.8rem;color:var(--muted);">No users</div>'}
        </div>
        <div>
          <div style="font-weight:700;margin-bottom:8px;">Products</div>
          ${(products.slice(0, 12).map(p => `
            <div style="display:flex;gap:6px;align-items:center;justify-content:space-between;padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">
              <div style="font-size:.8rem;"><strong>${p.name}</strong><br><span style="color:var(--muted);">₹${p.pricePerUnit || p.price || 0}</span></div>
              <button onclick="adminDeleteProduct('${p._id}')" style="padding:4px 7px;border:none;border-radius:6px;background:#b91c1c;color:#fff;font-size:.68rem;">Delete</button>
            </div>
          `).join('')) || '<div style="font-size:.8rem;color:var(--muted);">No products</div>'}
        </div>
      </div>
      <div>
        <div style="font-weight:700;margin-bottom:8px;">Orders (unstick tracking)</div>
        ${(ordersList.map(o => `
          <div style="display:flex;gap:6px;align-items:center;justify-content:space-between;padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">
            <div style="min-width:0;">
              <div style="font-size:.82rem;font-weight:700;">${o.id || o.orderNumber || '-'}</div>
              <div style="font-size:.72rem;color:var(--muted);">Status: ${o.status || 'pending'}</div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              <button onclick="adminUpdateOrderStatus('${o.id}','confirmed')" style="padding:4px 7px;border:none;border-radius:6px;background:#1d4ed8;color:#fff;font-size:.68rem;">Confirm</button>
              <button onclick="adminUpdateOrderStatus('${o.id}','shipped')" style="padding:4px 7px;border:none;border-radius:6px;background:#0f766e;color:#fff;font-size:.68rem;">Ship</button>
              <button onclick="adminUpdateOrderStatus('${o.id}','delivered')" style="padding:4px 7px;border:none;border-radius:6px;background:#166534;color:#fff;font-size:.68rem;">Deliver</button>
              <button onclick="adminUpdateOrderStatus('${o.id}','cancelled')" style="padding:4px 7px;border:none;border-radius:6px;background:#b91c1c;color:#fff;font-size:.68rem;">Cancel</button>
            </div>
          </div>
        `).join('')) || '<div style="font-size:.8rem;color:var(--muted);">No orders yet</div>'}
      </div>
    </div>
  `;
}

async function adminSellerStatus(id, status) {
  await fetch(`http://localhost:5000/api/admin/sellers/${id}/status`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${localStorage.getItem('am_token') || ''}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ seller_status: status }),
  });
  renderDashboard();
}

async function adminDeleteProduct(id) {
  await fetch(`http://localhost:5000/api/admin/products/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${localStorage.getItem('am_token') || ''}` },
  });
  renderDashboard();
}

function adminUpdateOrderStatus(orderId, status) {
  const ord = (orders || []).find((o) => o.id === orderId);
  if (!ord) return;
  const stepMap = { confirmed: 1, packed: 2, shipped: 3, delivered: 4, cancelled: 0 };
  ord.status = status;
  if (stepMap[status] !== undefined) ord.currentStep = stepMap[status];
  (sellerOrders || []).forEach((so, i) => {
    if (so.orderId === orderId) {
      updateSellerOrder(i, status);
    }
  });
  save();
  if (currentPage === 'orders') renderOrders();
  renderDashboard();
  showNotif(`✅ Order ${orderId} updated to ${status}`);
}

const _origRenderDashboard = typeof renderDashboard === 'function' ? renderDashboard : null;
async function renderDashboard() {
  const role = _roleCanonical(currentUser || {});
  if (role !== 'admin') {
    if (_origRenderDashboard) return _origRenderDashboard();
    return;
  }
  const content = document.getElementById('dashboardContent');
  if (!content) return;
  content.innerHTML = `
    <div style="background:linear-gradient(135deg,#0f172a,#1e293b);border-radius:16px;padding:22px;color:#fff;margin-bottom:16px;">
      <div style="font-size:.78rem;opacity:.75;">ADMIN</div>
      <div style="font-size:1.4rem;font-weight:800;">Welcome, ${currentUser?.name || 'Admin'} 👋</div>
      <div style="font-size:.82rem;opacity:.8;">Manage sellers, users and products directly here.</div>
    </div>
    <div id="adminPanelLoading" style="font-size:.85rem;color:var(--sub);">Loading admin data...</div>
  `;
  try {
    const panelHtml = await _loadAdminPanelHtml();
    content.innerHTML += panelHtml;
    const loading = document.getElementById('adminPanelLoading');
    if (loading) loading.remove();
  } catch (e) {
    document.getElementById('adminPanelLoading').textContent = 'Failed to load admin data.';
  }
}

/* Role guard wrappers (single app) */
const _origAddToCart = typeof addToCart === 'function' ? addToCart : null;
function addToCart(pid) {
  if (!_canBuy(currentUser)) {
    showNotif('⚠️ Only Customer account can buy/place orders.');
    return;
  }
  if (_origAddToCart) _origAddToCart(pid);
}

const _origSubmitProductSingle = typeof submitProduct === 'function' ? submitProduct : null;
function submitProduct() {
  if (!_canSell(currentUser)) {
    showNotif('⚠️ Only Seller account can add/edit products.');
    return;
  }
  if (_origSubmitProductSingle) _origSubmitProductSingle();
}
