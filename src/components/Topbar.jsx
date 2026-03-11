import React, { useState, useEffect } from 'react';
import { LuMenu, LuBell, LuLogOut } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';

const Topbar = ({ title, toggleSidebar }) => {
  const { logout } = useAuth();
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
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-actions">
        <div className="topbar-time">{time}</div>
        <button className="topbar-btn" title="Notifications">
          <LuBell size={20} />
          <span className="notif-dot"></span>
        </button>
        <button className="topbar-btn logout-btn" title="Logout" onClick={logout}>
          <LuLogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
