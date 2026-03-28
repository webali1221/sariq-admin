import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LuLayoutDashboard, 
  LuClipboardList, 
  LuUtensils, 
  LuStore, 
  LuCreditCard, 
  LuChartBar, 
  LuPlug, 
  LuPizza
} from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

const Sidebar = ({ collapsed }) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!user) return null;

  const adminOnly = user.role === 'Admin';
  const managerPlus = user.role === 'Admin' || user.role === 'Manager';

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <LuPizza size={24} color="white" />
        </div>
        {!collapsed && (
          <div className="logo-text">
            <span className="brand-name">{t('sidebar_brand')}</span>
            <span className="brand-sub">{t('sidebar_admin')}</span>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-title">{!collapsed && t('sidebar_main')}</div>
        <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon"><LuLayoutDashboard /></div>
          {!collapsed && <span className="nav-label">{t('nav_dashboard')}</span>}
        </NavLink>
        <NavLink to="/orders" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon"><LuClipboardList /></div>
          {!collapsed && (
            <>
              <span className="nav-label">{t('nav_orders')}</span>
              <span className="nav-badge">4</span>
            </>
          )}
        </NavLink>

        {managerPlus && (
          <>
            <div className="nav-section-title">{!collapsed && t('sidebar_management')}</div>
            <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <div className="nav-icon"><LuUtensils /></div>
              {!collapsed && <span className="nav-label">{t('nav_products')}</span>}
            </NavLink>
            <NavLink to="/branches" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <div className="nav-icon"><LuStore /></div>
              {!collapsed && <span className="nav-label">{t('nav_branches')}</span>}
            </NavLink>
          </>
        )}

        {adminOnly && (
          <>
            <div className="nav-section-title">{!collapsed && t('sidebar_finance')}</div>
            <NavLink to="/payments" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <div className="nav-icon"><LuCreditCard /></div>
              {!collapsed && <span className="nav-label">{t('nav_payments')}</span>}
            </NavLink>
            <div className="nav-section-title">{!collapsed && t('sidebar_analytics')}</div>
            <NavLink to="/reports" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <div className="nav-icon"><LuChartBar /></div>
              {!collapsed && <span className="nav-label">{t('nav_reports')}</span>}
            </NavLink>
            <NavLink to="/integration" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <div className="nav-icon"><LuPlug /></div>
              {!collapsed && <span className="nav-label">{t('nav_integration')}</span>}
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">{user.avatar}</div>
        {!collapsed && (
          <div className="sidebar-user-info">
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role}</div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
