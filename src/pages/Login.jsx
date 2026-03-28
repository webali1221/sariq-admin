import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LuUser, LuLock, LuPizza } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Login = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/dashboard');
    } else {
      setError(t('login_error'));
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', position: 'relative' }}>
      {/* Language switcher in top-right corner */}
      <div style={{ position: 'absolute', top: '24px', right: '24px' }}>
        <LanguageSwitcher />
      </div>

      <div className="card" style={{ width: '400px', padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}><LuPizza color="#FF6B35" /></div>
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>{t('login_title')}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{t('login_subtitle')}</p>
        </div>

        {error && <div className="badge badge-danger" style={{ width: '100%', marginBottom: '20px', padding: '10px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label className="form-label" style={{ display: 'block', marginBottom: '6px', fontSize: '12px' }}>{t('login_username')}</label>
            <div style={{ position: 'relative' }}>
              <LuUser style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                className="form-control" 
                style={{ paddingLeft: '40px' }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label" style={{ display: 'block', marginBottom: '6px', fontSize: '12px' }}>{t('login_password')}</label>
            <div style={{ position: 'relative' }}>
              <LuLock style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                className="form-control" 
                type="password"
                style={{ paddingLeft: '40px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>{t('login_btn')}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
