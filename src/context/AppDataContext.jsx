import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DEMO_BRANCHES, DEMO_ORDERS, DEMO_STAFF, DEMO_PAYMENTS } from '../data/demo';

const AppDataContext = createContext();

const LS_KEYS = {
  products: 'sbp_products',
  branches: 'sbp_branches',
  staff:    'sbp_staff',
  orders:   'sbp_orders',
  payments: 'sbp_payments',
};

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

export const AppDataProvider = ({ children }) => {
  const [products, setProductsState] = useState(() => load(LS_KEYS.products, []));
  const [branches, setBranchesState] = useState(() => load(LS_KEYS.branches, DEMO_BRANCHES));
  const [staff,    setStaffState]    = useState(() => load(LS_KEYS.staff,    DEMO_STAFF));
  const [orders,   setOrdersState]   = useState(() => load(LS_KEYS.orders,   DEMO_ORDERS));
  const [payments, setPaymentsState] = useState(() => load(LS_KEYS.payments, DEMO_PAYMENTS));

  // ── persist on change ──────────────────────────────────────────
  useEffect(() => save(LS_KEYS.products, products), [products]);
  useEffect(() => save(LS_KEYS.branches, branches), [branches]);
  useEffect(() => save(LS_KEYS.staff,    staff),    [staff]);
  useEffect(() => save(LS_KEYS.orders,   orders),   [orders]);
  useEffect(() => save(LS_KEYS.payments, payments), [payments]);

  // ── PRODUCTS ───────────────────────────────────────────────────
  const addProduct = useCallback((product) => {
    setProductsState(prev => {
      const next = [...prev, { ...product, id: Date.now(), status: 'active', sold_today: 0, rating: 0 }];
      return next;
    });
  }, []);

  const updateProduct = useCallback((id, data) => {
    setProductsState(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }, []);

  const toggleProductStatus = useCallback((id) => {
    setProductsState(prev =>
      prev.map(p => p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p)
    );
  }, []);

  // ── BRANCHES ───────────────────────────────────────────────────
  const addBranch = useCallback((branch) => {
    setBranchesState(prev => [
      ...prev,
      { ...branch, id: Date.now(), status: 'active', orders_today: 0, revenue_today: 0, staff: 0 }
    ]);
  }, []);

  const updateBranch = useCallback((id, data) => {
    setBranchesState(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  }, []);

  const toggleBranchStatus = useCallback((id) => {
    setBranchesState(prev =>
      prev.map(b => b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b)
    );
  }, []);

  // ── STAFF ──────────────────────────────────────────────────────
  const addStaff = useCallback((member) => {
    setStaffState(prev => [
      ...prev,
      { ...member, id: Date.now(), status: 'active', joined: new Date().toISOString().slice(0, 10) }
    ]);
  }, []);

  const updateStaff = useCallback((id, data) => {
    setStaffState(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  }, []);

  const toggleStaffStatus = useCallback((id) => {
    setStaffState(prev =>
      prev.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s)
    );
  }, []);

  // ── ORDERS ─────────────────────────────────────────────────────
  const updateOrderStatus = useCallback((id, newStatus) => {
    setOrdersState(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  }, []);

  // ── VALUE ──────────────────────────────────────────────────────
  const value = {
    // data
    products, branches, staff, orders, payments,
    // products
    addProduct, updateProduct, toggleProductStatus,
    // branches
    addBranch, updateBranch, toggleBranchStatus,
    // staff
    addStaff, updateStaff, toggleStaffStatus,
    // orders
    updateOrderStatus,
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
