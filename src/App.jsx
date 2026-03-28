import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { useLanguage } from './i18n/LanguageContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Products from './pages/Products';
import Branches from './pages/Branches';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import Integration from './pages/Integration';

const AppContent = () => {
  const { user, loading } = useAuth();
  const { t } = useLanguage();
  const [collapsed, setCollapsed] = useState(false);

  if (loading) return <div style={{ color: 'white' }}>{t('loading')}</div>;

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} />
      <div className={`main-content ${collapsed ? 'expanded' : ''}`}>
        <Routes>
          <Route path="/dashboard" element={<><Topbar pageKey="nav_dashboard" toggleSidebar={() => setCollapsed(!collapsed)} /><Dashboard /></>} />
          <Route path="/orders" element={<><Topbar pageKey="nav_orders" toggleSidebar={() => setCollapsed(!collapsed)} /><Orders /></>} />
          <Route path="/products" element={<><Topbar pageKey="nav_products" toggleSidebar={() => setCollapsed(!collapsed)} /><Products /></>} />
          <Route path="/branches" element={<><Topbar pageKey="nav_branches" toggleSidebar={() => setCollapsed(!collapsed)} /><Branches /></>} />
          <Route path="/payments" element={<><Topbar pageKey="nav_payments" toggleSidebar={() => setCollapsed(!collapsed)} /><Payments /></>} />
          <Route path="/reports" element={<><Topbar pageKey="nav_reports" toggleSidebar={() => setCollapsed(!collapsed)} /><Reports /></>} />
          <Route path="/integration" element={<><Topbar pageKey="nav_integration" toggleSidebar={() => setCollapsed(!collapsed)} /><Integration /></>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <AppDataProvider>
            <AppContent />
          </AppDataProvider>
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
};

export default App;
