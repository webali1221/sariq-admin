// =============================================
// SARIQ BOLLA PIZZA – SHARED UTILITIES
// =============================================

// ---- AUTH MANAGEMENT ----
const SBP = {
  // Demo users
  users: [
    { id: 1, name: 'Abdunabi To\'lqinov', username: 'admin', password: 'admin123', role: 'Admin', avatar: 'AN', branch: null },
    { id: 2, name: 'Alibek Azimov', username: 'manager', password: 'manager123', role: 'Manager', avatar: 'BT', branch: 'Chilonzor' },
    { id: 3, name: 'Ilyos Suyunov', username: 'operator', password: 'op123', role: 'Operator', avatar: 'JY', branch: 'Yunusabad' },
  ],

  login(username, password) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      sessionStorage.setItem('sbp_user', JSON.stringify(user));
      return user;
    }
    return null;
  },

  logout() {
    sessionStorage.removeItem('sbp_user');
    window.location.href = '../pages/login.html';
  },

  getUser() {
    const raw = sessionStorage.getItem('sbp_user');
    return raw ? JSON.parse(raw) : null;
  },

  requireAuth() {
    const user = this.getUser();
    if (!user) {
      window.location.href = '../pages/login.html';
      return null;
    }
    return user;
  },

  can(user, action) {
    const perms = {
      Admin: ['all'],
      Manager: ['orders', 'products', 'reports', 'staff_view'],
      Operator: ['orders_view', 'orders_update'],
    };
    const role = perms[user.role] || [];
    return role.includes('all') || role.includes(action);
  }
};

// ---- TOAST NOTIFICATIONS ----
function showToast(message, type = 'info', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const iconMap = { success: 'check-circle', error: 'x-circle', warning: 'alert-triangle', info: 'info' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i data-lucide="${iconMap[type]||'info'}" class="icon-sm"></i><span>${message}</span>`;
  if (window.lucide) lucide.createIcons({ icons: {}, nameAttr: 'data-lucide', attrs: { class: 'icon-sm' } });
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- MODAL HELPERS ----
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

// ---- FORMAT HELPERS ----
function formatCurrency(amount, currency = 'UZS') {
  if (currency === 'UZS') return new Intl.NumberFormat('uz-UZ').format(amount) + ' so\'m';
  return '$' + new Intl.NumberFormat('en-US').format(amount);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ---- CLOCK ----
function startClock(el) {
  if (!el) return;
  function tick() {
    el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

// ---- SIDEBAR TOGGLE ----
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const mainContent = document.querySelector('.main-content');
  const toggleBtn = document.querySelector('.topbar-toggle');

  if (!sidebar || !toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      sidebar.classList.toggle('mobile-open');
    } else {
      sidebar.classList.toggle('collapsed');
      mainContent?.classList.toggle('expanded');
    }
  });

  // Close sidebar on mobile overlay click
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 &&
        !sidebar.contains(e.target) &&
        !toggleBtn.contains(e.target)) {
      sidebar.classList.remove('mobile-open');
    }
  });
}

// ---- LUCIDE ICONS INITIALIZER ----
function initIcons() {
  if (window.lucide) lucide.createIcons();
}

// ---- INIT LAYOUT ----
function initLayout(pageId) {
  const user = SBP.requireAuth();
  if (!user) return null;

  // Set user info in sidebar
  const nameEl = document.querySelector('.user-name');
  const roleEl = document.querySelector('.user-role');
  const avatarEl = document.querySelector('.user-avatar');
  if (nameEl) nameEl.textContent = user.name;
  if (roleEl) roleEl.textContent = user.role;
  if (avatarEl) avatarEl.textContent = user.avatar;

  // Mark active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageId) item.classList.add('active');
  });

  // Start clock
  startClock(document.querySelector('.topbar-time'));

  // Logout
  document.querySelector('.logout-btn')?.addEventListener('click', () => SBP.logout());

  // Render Lucide icons
  initIcons();

  initSidebar();
  return user;
}

// ---- DEMO DATA ----
const DEMO = {
  branches: [
    { id: 1, name: 'Chilonzor', address: 'Chilonzor ko\'chasi 45', status: 'active', manager: 'Barno Tosheva', phone: '+998 71 234-5678', orders_today: 47, revenue_today: 3820000, staff: 8, hours: '09:00–23:00' },
    { id: 2, name: 'Yunusabad', address: 'Yunusabad 12-mavze 8', status: 'active', manager: 'Sardor Mirzaev', phone: '+998 71 345-6789', orders_today: 62, revenue_today: 5140000, staff: 11, hours: '09:00–23:00' },
    { id: 3, name: 'Mirzo Ulugbek', address: 'MU ko\'chasi 112', status: 'active', manager: 'Nilufar Azimova', phone: '+998 71 456-7890', orders_today: 38, revenue_today: 2980000, staff: 7, hours: '10:00–22:00' },
    { id: 4, name: 'Shayxontohur', address: 'Shayxontohur 67', status: 'inactive', manager: 'Farhodjon Ergashev', phone: '+998 71 567-8901', orders_today: 0, revenue_today: 0, staff: 5, hours: 'Closed' },
  ],

  products: [
    { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 65000, cost: 22000, image: '🍕', status: 'active', branches: [1,2,3,4], discount: 0, sold_today: 142, rating: 4.8 },
    { id: 2, name: 'Pepperoni Pizza', category: 'Pizza', price: 72000, cost: 26000, image: '🍕', status: 'active', branches: [1,2,3,4], discount: 10, sold_today: 98, rating: 4.9 },
    { id: 3, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 78000, cost: 28000, image: '🍕', status: 'active', branches: [1,2,3], discount: 0, sold_today: 76, rating: 4.7 },
    { id: 4, name: 'Vegetarian Pizza', category: 'Pizza', price: 58000, cost: 18000, image: '🥗', status: 'active', branches: [1,2,3,4], discount: 15, sold_today: 45, rating: 4.5 },
    { id: 5, name: 'Caesar Salad', category: 'Salads', price: 35000, cost: 12000, image: '🥗', status: 'active', branches: [1,2,3,4], discount: 0, sold_today: 38, rating: 4.6 },
    { id: 6, name: 'Garlic Bread', category: 'Sides', price: 18000, cost: 5000, image: '🥖', status: 'active', branches: [1,2,3,4], discount: 0, sold_today: 89, rating: 4.4 },
    { id: 7, name: 'Coca-Cola (1L)', category: 'Drinks', price: 15000, cost: 7000, image: '🥤', status: 'active', branches: [1,2,3,4], discount: 0, sold_today: 120, rating: 4.2 },
    { id: 8, name: 'Tiramisu', category: 'Desserts', price: 28000, cost: 9000, image: '🍰', status: 'inactive', branches: [1,2], discount: 0, sold_today: 0, rating: 4.7 },
    { id: 9, name: '4 Cheese Pizza', category: 'Pizza', price: 82000, cost: 30000, image: '🍕', status: 'active', branches: [1,2,3,4], discount: 5, sold_today: 54, rating: 4.8 },
    { id: 10, name: 'Hawaiian Pizza', category: 'Pizza', price: 70000, cost: 24000, image: '🍕', status: 'active', branches: [1,2,3], discount: 0, sold_today: 41, rating: 4.3 },
  ],

  orders: [
    { id: 'ORD-2341', branch: 'Yunusabad', customer: 'Odil Karimov', phone: '+998 90 123-4567', items: 'Pepperoni Pizza x2, Cola x2', total: 174000, status: 'delivered', payment: 'online', created: '2026-03-11T12:30:00', type: 'delivery' },
    { id: 'ORD-2342', branch: 'Chilonzor', customer: 'Malika Rahimova', phone: '+998 91 234-5678', items: 'Margherita Pizza x1, Garlic Bread x2', total: 101000, status: 'preparing', payment: 'cash', created: '2026-03-11T12:48:00', type: 'dine-in' },
    { id: 'ORD-2343', branch: 'Mirzo Ulugbek', customer: 'Bobur Tursunov', phone: '+998 93 345-6789', items: 'BBQ Chicken x1, Caesar Salad x2', total: 148000, status: 'accepted', payment: 'card', created: '2026-03-11T12:55:00', type: 'delivery' },
    { id: 'ORD-2344', branch: 'Yunusabad', customer: 'Shahnoza Yusupova', phone: '+998 94 456-7890', items: '4 Cheese Pizza x2, Tiramisu x2', total: 220000, status: 'new', payment: 'online', created: '2026-03-11T13:02:00', type: 'delivery' },
    { id: 'ORD-2345', branch: 'Chilonzor', customer: 'Dilshod Ergashev', phone: '+998 95 567-8901', items: 'Hawaiian Pizza x1, Cola x3', total: 115000, status: 'new', payment: 'cash', created: '2026-03-11T13:05:00', type: 'takeaway' },
    { id: 'ORD-2346', branch: 'Yunusabad', customer: 'Zulfiya Nazarova', phone: '+998 97 678-9012', items: 'Pepperoni x3, Garlic Bread x3', total: 270000, status: 'preparing', payment: 'online', created: '2026-03-11T13:10:00', type: 'delivery' },
    { id: 'ORD-2347', branch: 'Mirzo Ulugbek', customer: 'Jasur Mirzayev', phone: '+998 90 789-0123', items: 'Vegetarian Pizza x2, Salad x1', total: 151000, status: 'delivered', payment: 'card', created: '2026-03-11T11:30:00', type: 'dine-in' },
    { id: 'ORD-2348', branch: 'Chilonzor', customer: 'Murod Xasanov', phone: '+998 91 890-1234', items: 'Margherita x3, Cola x3', total: 240000, status: 'cancelled', payment: 'online', created: '2026-03-11T10:20:00', type: 'delivery' },
  ],

  staff: [
    { id: 1, name: 'Alisher Nazarov', role: 'Admin', branch: 'All Branches', email: 'alisher@sariqbolla.uz', phone: '+998 71 100-0001', status: 'active', joined: '2023-01-15' },
    { id: 2, name: 'Barno Tosheva', role: 'Manager', branch: 'Chilonzor', email: 'barno@sariqbolla.uz', phone: '+998 71 100-0002', status: 'active', joined: '2023-03-20' },
    { id: 3, name: 'Sardor Mirzaev', role: 'Manager', branch: 'Yunusabad', email: 'sardor@sariqbolla.uz', phone: '+998 71 100-0003', status: 'active', joined: '2023-05-10' },
    { id: 4, name: 'Nilufar Azimova', role: 'Manager', branch: 'Mirzo Ulugbek', email: 'nilufar@sariqbolla.uz', phone: '+998 71 100-0004', status: 'active', joined: '2023-06-01' },
    { id: 5, name: 'Jasur Yusupov', role: 'Operator', branch: 'Yunusabad', email: 'jasur@sariqbolla.uz', phone: '+998 90 500-0005', status: 'active', joined: '2023-08-15' },
    { id: 6, name: 'Gulnora Saidova', role: 'Operator', branch: 'Chilonzor', email: 'gulnora@sariqbolla.uz', phone: '+998 90 500-0006', status: 'active', joined: '2024-01-10' },
    { id: 7, name: 'Farhodjon Ergashev', role: 'Manager', branch: 'Shayxontohur', email: 'farhodjon@sariqbolla.uz', phone: '+998 71 100-0007', status: 'inactive', joined: '2023-09-20' },
    { id: 8, name: 'Kamola Xoliqova', role: 'Operator', branch: 'Mirzo Ulugbek', email: 'kamola@sariqbolla.uz', phone: '+998 90 500-0008', status: 'active', joined: '2024-02-05' },
  ],

  payments: [
    { id: 'PAY-881', order: 'ORD-2341', branch: 'Yunusabad', amount: 174000, method: 'Payme', status: 'success', date: '2026-03-11T12:32:00' },
    { id: 'PAY-882', order: 'ORD-2342', branch: 'Chilonzor', amount: 101000, method: 'Cash', status: 'pending', date: '2026-03-11T12:50:00' },
    { id: 'PAY-883', order: 'ORD-2343', branch: 'Mirzo Ulugbek', amount: 148000, method: 'Card', status: 'success', date: '2026-03-11T12:57:00' },
    { id: 'PAY-884', order: 'ORD-2344', branch: 'Yunusabad', amount: 220000, method: 'Click', status: 'success', date: '2026-03-11T13:03:00' },
    { id: 'PAY-885', order: 'ORD-2345', branch: 'Chilonzor', amount: 115000, method: 'Cash', status: 'pending', date: '2026-03-11T13:07:00' },
    { id: 'PAY-886', order: 'ORD-2346', branch: 'Yunusabad', amount: 270000, method: 'Uzum', status: 'success', date: '2026-03-11T13:12:00' },
    { id: 'PAY-887', order: 'ORD-2347', branch: 'Mirzo Ulugbek', amount: 151000, method: 'Card', status: 'success', date: '2026-03-11T11:32:00' },
    { id: 'PAY-888', order: 'ORD-2348', branch: 'Chilonzor', amount: 240000, method: 'Payme', status: 'refunded', date: '2026-03-11T10:22:00' },
  ]
};

// ---- NAV SIDEBAR HTML ----
function renderSidebar(user) {
  const adminOnly = (user.role === 'Admin');
  const managerPlus = (user.role === 'Admin' || user.role === 'Manager');

  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <div class="logo-icon"><i data-lucide="pizza" class="icon-lg" style="color:white"></i></div>
      <div class="logo-text">
        <span class="brand-name">Sariq Bolla</span>
        <span class="brand-sub">Admin Panel</span>
      </div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-title">Main</div>
      <div class="nav-item" data-page="dashboard" onclick="navigate('dashboard')">
        <div class="nav-icon"><i data-lucide="layout-dashboard" class="icon-md"></i></div>
        <span class="nav-label">Dashboard</span>
      </div>
      <div class="nav-item" data-page="orders" onclick="navigate('orders')">
        <div class="nav-icon"><i data-lucide="clipboard-list" class="icon-md"></i></div>
        <span class="nav-label">Orders</span>
        <span class="nav-badge" id="new-orders-badge">4</span>
      </div>
      ${managerPlus ? `
      <div class="nav-section-title">Management</div>
      <div class="nav-item" data-page="products" onclick="navigate('products')">
        <div class="nav-icon"><i data-lucide="utensils" class="icon-md"></i></div>
        <span class="nav-label">Products</span>
      </div>
      <div class="nav-item" data-page="branches" onclick="navigate('branches')">
        <div class="nav-icon"><i data-lucide="store" class="icon-md"></i></div>
        <span class="nav-label">Branches & Staff</span>
      </div>
      ` : ''}
      ${adminOnly ? `
      <div class="nav-section-title">Finance</div>
      <div class="nav-item" data-page="payments" onclick="navigate('payments')">
        <div class="nav-icon"><i data-lucide="credit-card" class="icon-md"></i></div>
        <span class="nav-label">Payments</span>
      </div>
      <div class="nav-section-title">Analytics</div>
      <div class="nav-item" data-page="reports" onclick="navigate('reports')">
        <div class="nav-icon"><i data-lucide="bar-chart-2" class="icon-md"></i></div>
        <span class="nav-label">Reports</span>
      </div>
      <div class="nav-item" data-page="integration" onclick="navigate('integration')">
        <div class="nav-icon"><i data-lucide="plug" class="icon-md"></i></div>
        <span class="nav-label">Integration</span>
      </div>
      ` : ''}
    </nav>
    <div class="sidebar-user">
      <div class="user-avatar">${user.avatar}</div>
      <div class="sidebar-user-info">
        <div class="user-name">${user.name}</div>
        <div class="user-role">${user.role}</div>
      </div>
    </div>
  </aside>`;
}

function navigate(page) {
  window.location.href = `../pages/${page}.html`;
}

function renderTopbar(title) {
  return `
  <div class="topbar">
    <button class="topbar-toggle" id="sidebar-toggle"><i data-lucide="menu" class="icon-md"></i></button>
    <h1 class="topbar-title">${title}</h1>
    <div class="topbar-actions">
      <div class="topbar-time" id="clock"></div>
      <button class="topbar-btn" onclick="showToast('No new alerts', 'info')" title="Notifications" style="position:relative">
        <i data-lucide="bell" class="icon-md"></i>
        <span class="notif-dot"></span>
      </button>
      <button class="topbar-btn logout-btn" title="Logout"><i data-lucide="log-out" class="icon-md"></i></button>
    </div>
  </div>`;
}
