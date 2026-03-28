import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const LANGS = [
  { code: 'uz', label: 'UZ', flag: '🇺🇿', name: "O'zbek" },
  { code: 'ru', label: 'RU', flag: '🇷🇺', name: 'Русский' },
  { code: 'en', label: 'EN', flag: '🇬🇧', name: 'English' },
];

const LanguageSwitcher = () => {
  const { lang, changeLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGS.find(l => l.code === lang) || LANGS[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', zIndex: 200 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'var(--bg-input)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '6px 12px',
          cursor: 'pointer',
          color: 'var(--text-primary)',
          fontSize: '13px',
          fontWeight: '700',
          fontFamily: 'inherit',
          transition: 'all 0.2s',
          minWidth: '72px',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--brand-primary)';
          e.currentTarget.style.color = 'var(--brand-primary)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border-color)';
          e.currentTarget.style.color = 'var(--text-primary)';
        }}
        title="Switch language"
      >
        <span style={{ fontSize: '16px', lineHeight: 1 }}>{current.flag}</span>
        <span>{current.label}</span>
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="currentColor"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', marginLeft: '2px' }}
        >
          <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          overflow: 'hidden',
          minWidth: '140px',
          animation: 'fadeInDown 0.15s ease',
        }}>
          {LANGS.map(l => (
            <button
              key={l.code}
              onClick={() => { changeLang(l.code); setOpen(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                width: '100%',
                padding: '10px 14px',
                background: lang === l.code ? 'rgba(255,107,53,0.1)' : 'none',
                border: 'none',
                cursor: 'pointer',
                color: lang === l.code ? 'var(--brand-primary)' : 'var(--text-secondary)',
                fontSize: '13px',
                fontWeight: lang === l.code ? '700' : '500',
                fontFamily: 'inherit',
                textAlign: 'left',
                transition: 'background 0.15s',
                borderLeft: lang === l.code ? '3px solid var(--brand-primary)' : '3px solid transparent',
              }}
              onMouseEnter={e => {
                if (lang !== l.code) e.currentTarget.style.background = 'var(--bg-input)';
              }}
              onMouseLeave={e => {
                if (lang !== l.code) e.currentTarget.style.background = 'none';
              }}
            >
              <span style={{ fontSize: '18px' }}>{l.flag}</span>
              <div>
                <div style={{ fontWeight: '700', fontSize: '13px' }}>{l.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{l.name}</div>
              </div>
              {lang === l.code && (
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14" style={{ marginLeft: 'auto' }}>
                  <path d="M2 7l3.5 3.5L12 3" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
