// =============================================
// SARIQ BOLLA PIZZA – DEMO DATA
// =============================================

export const DEMO_USERS = [
  { id: 1, name: 'Abdunabi To\'lqinov', username: 'admin',    password: 'admin123',    role: 'Admin',    avatar: 'AN', branch: null },
];

export const DEMO_BRANCHES = [
  { id: 1, name: 'Chilonzor',      address: "Chilonzor ko'chasi 45", status: 'active',   manager: 'Barno Tosheva',    phone: '+998 71 234-5678', orders_today: 47, revenue_today: 3820000, staff: 8,  hours: '09:00–23:00' },
  { id: 2, name: 'Yunusabad',      address: 'Yunusabad 12-mavze 8',  status: 'active',   manager: 'Sardor Mirzaev',   phone: '+998 71 345-6789', orders_today: 62, revenue_today: 5140000, staff: 11, hours: '09:00–23:00' },
  { id: 3, name: 'Mirzo Ulugbek',  address: "MU ko'chasi 112",       status: 'active',   manager: 'Nilufar Azimova',  phone: '+998 71 456-7890', orders_today: 38, revenue_today: 2980000, staff: 7,  hours: '10:00–22:00' },
  { id: 4, name: 'Shayxontohur',   address: 'Shayxontohur 67',       status: 'inactive', manager: 'Farhodjon Ergashev', phone: '+998 71 567-8901', orders_today: 0, revenue_today: 0,       staff: 5,  hours: 'Closed' },
];

export const DEMO_PRODUCTS = [
  { id: 1,  name: 'Margherita Pizza',  category: 'Pizza',    price: 65000, cost: 22000, icon: 'pizza', status: 'active',   branches: [1,2,3,4], discount: 0,  sold_today: 142, rating: 4.8 },
  { id: 2,  name: 'Pepperoni Pizza',   category: 'Pizza',    price: 72000, cost: 26000, icon: 'pizza', status: 'active',   branches: [1,2,3,4], discount: 10, sold_today: 98,  rating: 4.9 },
  { id: 3,  name: 'BBQ Chicken Pizza', category: 'Pizza',    price: 78000, cost: 28000, icon: 'pizza', status: 'active',   branches: [1,2,3],   discount: 0,  sold_today: 76,  rating: 4.7 },
  { id: 4,  name: 'Vegetarian Pizza',  category: 'Pizza',    price: 58000, cost: 18000, icon: 'salad', status: 'active',   branches: [1,2,3,4], discount: 15, sold_today: 45,  rating: 4.5 },
  { id: 5,  name: 'Caesar Salad',      category: 'Salads',   price: 35000, cost: 12000, icon: 'salad', status: 'active',   branches: [1,2,3,4], discount: 0,  sold_today: 38,  rating: 4.6 },
  { id: 6,  name: 'Garlic Bread',      category: 'Sides',    price: 18000, cost: 5000,  icon: 'bread', status: 'active',   branches: [1,2,3,4], discount: 0,  sold_today: 89,  rating: 4.4 },
  { id: 7,  name: 'Coca-Cola (1L)',    category: 'Drinks',   price: 15000, cost: 7000,  icon: 'coffee',status: 'active',   branches: [1,2,3,4], discount: 0,  sold_today: 120, rating: 4.2 },
  { id: 8,  name: 'Tiramisu',          category: 'Desserts', price: 28000, cost: 9000,  icon: 'cake',  status: 'inactive', branches: [1,2],     discount: 0,  sold_today: 0,   rating: 4.7 },
  { id: 9,  name: '4 Cheese Pizza',    category: 'Pizza',    price: 82000, cost: 30000, icon: 'pizza', status: 'active',   branches: [1,2,3,4], discount: 5,  sold_today: 54,  rating: 4.8 },
  { id: 10, name: 'Hawaiian Pizza',    category: 'Pizza',    price: 70000, cost: 24000, icon: 'pizza', status: 'active',   branches: [1,2,3],   discount: 0,  sold_today: 41,  rating: 4.3 },
];

export const DEMO_ORDERS = [
  { id: 'ORD-2341', branch: 'Yunusabad',     customer: 'Odil Karimov',    phone: '+998 90 123-4567', items: 'Pepperoni Pizza x2, Cola x2',          total: 174000, status: 'delivered', payment: 'Online', created: '2026-03-11T12:30:00', type: 'delivery' },
  { id: 'ORD-2342', branch: 'Chilonzor',     customer: 'Malika Rahimova', phone: '+998 91 234-5678', items: 'Margherita Pizza x1, Garlic Bread x2',  total: 101000, status: 'preparing', payment: 'Cash',   created: '2026-03-11T12:48:00', type: 'dine-in' },
  { id: 'ORD-2343', branch: 'Mirzo Ulugbek', customer: 'Bobur Tursunov',  phone: '+998 93 345-6789', items: 'BBQ Chicken x1, Caesar Salad x2',       total: 148000, status: 'accepted',  payment: 'Card',   created: '2026-03-11T12:55:00', type: 'delivery' },
  { id: 'ORD-2344', branch: 'Yunusabad',     customer: 'Shahnoza Yusupova',phone:'+998 94 456-7890', items: '4 Cheese Pizza x2, Tiramisu x2',        total: 220000, status: 'new',       payment: 'Online', created: '2026-03-11T13:02:00', type: 'delivery' },
  { id: 'ORD-2345', branch: 'Chilonzor',     customer: 'Dilshod Ergashev', phone:'+998 95 567-8901', items: 'Hawaiian Pizza x1, Cola x3',            total: 115000, status: 'new',       payment: 'Cash',   created: '2026-03-11T13:05:00', type: 'takeaway' },
  { id: 'ORD-2346', branch: 'Yunusabad',     customer: 'Zulfiya Nazarova', phone:'+998 97 678-9012', items: 'Pepperoni x3, Garlic Bread x3',         total: 270000, status: 'preparing', payment: 'Online', created: '2026-03-11T13:10:00', type: 'delivery' },
  { id: 'ORD-2347', branch: 'Mirzo Ulugbek', customer: 'Jasur Mirzayev',  phone: '+998 90 789-0123', items: 'Vegetarian Pizza x2, Salad x1',         total: 151000, status: 'delivered', payment: 'Card',   created: '2026-03-11T11:30:00', type: 'dine-in' },
  { id: 'ORD-2348', branch: 'Chilonzor',     customer: 'Murod Xasanov',   phone: '+998 91 890-1234', items: 'Margherita x3, Cola x3',                total: 240000, status: 'cancelled', payment: 'Online', created: '2026-03-11T10:20:00', type: 'delivery' },
];

export const DEMO_STAFF = [
  { id: 1, name: 'Alisher Nazarov',   role: 'Admin',    branch: 'All Branches',  email: 'alisher@sariqbolla.uz',   phone: '+998 71 100-0001', status: 'active',   joined: '2023-01-15' },
  { id: 2, name: 'Barno Tosheva',     role: 'Manager',  branch: 'Chilonzor',     email: 'barno@sariqbolla.uz',     phone: '+998 71 100-0002', status: 'active',   joined: '2023-03-20' },
  { id: 3, name: 'Sardor Mirzaev',    role: 'Manager',  branch: 'Yunusabad',     email: 'sardor@sariqbolla.uz',    phone: '+998 71 100-0003', status: 'active',   joined: '2023-05-10' },
  { id: 4, name: 'Nilufar Azimova',   role: 'Manager',  branch: 'Mirzo Ulugbek', email: 'nilufar@sariqbolla.uz',   phone: '+998 71 100-0004', status: 'active',   joined: '2023-06-01' },
  { id: 5, name: 'Jasur Yusupov',     role: 'Operator', branch: 'Yunusabad',     email: 'jasur@sariqbolla.uz',     phone: '+998 90 500-0005', status: 'active',   joined: '2023-08-15' },
  { id: 6, name: 'Gulnora Saidova',   role: 'Operator', branch: 'Chilonzor',     email: 'gulnora@sariqbolla.uz',   phone: '+998 90 500-0006', status: 'active',   joined: '2024-01-10' },
  { id: 7, name: 'Farhodjon Ergashev',role: 'Manager',  branch: 'Shayxontohur',  email: 'farhodjon@sariqbolla.uz', phone: '+998 71 100-0007', status: 'inactive', joined: '2023-09-20' },
  { id: 8, name: 'Kamola Xoliqova',   role: 'Operator', branch: 'Mirzo Ulugbek', email: 'kamola@sariqbolla.uz',    phone: '+998 90 500-0008', status: 'active',   joined: '2024-02-05' },
];

export const DEMO_PAYMENTS = [
  { id: 'PAY-881', order: 'ORD-2341', branch: 'Yunusabad',     amount: 174000, method: 'Payme', status: 'success',  date: '2026-03-11T12:32:00' },
  { id: 'PAY-882', order: 'ORD-2342', branch: 'Chilonzor',     amount: 101000, method: 'Cash',  status: 'pending',  date: '2026-03-11T12:50:00' },
  { id: 'PAY-883', order: 'ORD-2343', branch: 'Mirzo Ulugbek', amount: 148000, method: 'Card',  status: 'success',  date: '2026-03-11T12:57:00' },
  { id: 'PAY-884', order: 'ORD-2344', branch: 'Yunusabad',     amount: 220000, method: 'Click', status: 'success',  date: '2026-03-11T13:03:00' },
  { id: 'PAY-885', order: 'ORD-2345', branch: 'Chilonzor',     amount: 115000, method: 'Cash',  status: 'pending',  date: '2026-03-11T13:07:00' },
  { id: 'PAY-886', order: 'ORD-2346', branch: 'Yunusabad',     amount: 270000, method: 'Uzum',  status: 'success',  date: '2026-03-11T13:12:00' },
  { id: 'PAY-887', order: 'ORD-2347', branch: 'Mirzo Ulugbek', amount: 151000, method: 'Card',  status: 'success',  date: '2026-03-11T11:32:00' },
  { id: 'PAY-888', order: 'ORD-2348', branch: 'Chilonzor',     amount: 240000, method: 'Payme', status: 'refunded', date: '2026-03-11T10:22:00' },
];

// ---- UTIL FUNCTIONS ----
export const fmt = {
  currency: (n) => new Intl.NumberFormat('uz-UZ').format(n) + " so'm",
  date: (s) => new Date(s).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
  time: (s) => new Date(s).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
  timeAgo: (s) => {
    const diff = Date.now() - new Date(s).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  },
};
