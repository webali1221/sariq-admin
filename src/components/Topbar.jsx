import React, { useState, useEffect } from 'react';
import { LuMenu, LuBell, LuLogOut } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Topbar = ({ pageKey, toggleSidebar }) => {
  const { logout } = useAuth();
  const { t } = useLanguage();
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="topbar">
      <button className="topbar-toggle" onClick={toggleSidebar}>
        <LuMenu size={20} />
      </button>
      <h1 className="topbar-title">{t(pageKey)}</h1>
      <div className="topbar-actions">
        <div className="topbar-time">{time}</div>
        <LanguageSwitcher />
        <button className="topbar-btn" title={t('topbar_notifications')}>
          <LuBell size={20} />
          <span className="notif-dot"></span>
        </button>
        <button className="topbar-btn logout-btn" title={t('topbar_logout')} onClick={logout}>
          <LuLogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
