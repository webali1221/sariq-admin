import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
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
  const [collapsed, setCollapsed] = useState(false);

  if (loading) return <div style={{ color: 'white' }}>Loading...</div>;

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
          <Route path="/dashboard" element={<><Topbar title="Dashboard" toggleSidebar={() => setCollapsed(!collapsed)} /><Dashboard /></>} />
          <Route path="/orders" element={<><Topbar title="Orders" toggleSidebar={() => setCollapsed(!collapsed)} /><Orders /></>} />
          <Route path="/products" element={<><Topbar title="Products" toggleSidebar={() => setCollapsed(!collapsed)} /><Products /></>} />
          <Route path="/branches" element={<><Topbar title="Branches" toggleSidebar={() => setCollapsed(!collapsed)} /><Branches /></>} />
          <Route path="/payments" element={<><Topbar title="Payments" toggleSidebar={() => setCollapsed(!collapsed)} /><Payments /></>} />
          <Route path="/reports" element={<><Topbar title="Reports" toggleSidebar={() => setCollapsed(!collapsed)} /><Reports /></>} />
          <Route path="/integration" element={<><Topbar title="Integration" toggleSidebar={() => setCollapsed(!collapsed)} /><Integration /></>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <AppDataProvider>
          <AppContent />
        </AppDataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
