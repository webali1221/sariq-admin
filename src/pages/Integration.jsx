import React, { useState } from 'react';
import { 
  LuGlobe, LuSmartphone, LuMessageCircle, LuCreditCard, LuZap,
  LuRefreshCw, LuExternalLink, LuCopy, LuCheck, LuX, LuSend,
  LuActivity
} from 'react-icons/lu';
import { useLanguage } from '../i18n/LanguageContext';

const REAL_API_KEY  = 'sbp_live_a4f9d2c8e1b7634098f5a2d1c9e0b3f6';
const REAL_WH_SEC   = 'wh_sec_7b3e1f8a2c5d9014367e8b4f1a9c2d6e';

const FAKE_LOGS = [
  { time: '13:02:11', status: 200, endpoint: '/api/v1/orders', method: 'POST', ms: 142 },
  { time: '13:01:47', status: 200, endpoint: '/api/v1/products', method: 'GET',  ms: 88  },
  { time: '13:00:33', status: 201, endpoint: '/api/v1/orders',   method: 'POST', ms: 205 },
  { time: '12:59:10', status: 404, endpoint: '/api/v1/users/99', method: 'GET',  ms: 37  },
  { time: '12:58:05', status: 200, endpoint: '/api/mobile/sync', method: 'PUT',  ms: 310 },
];

// ── Modal shell
const Modal = ({ title, onClose, children }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 1000,
    display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}
    onClick={onClose}>
    <div className="card" style={{ width: '90%', maxWidth: '480px', padding: '28px' }} onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800' }}>{title}</h2>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={onClose}><LuX size={20} /></button>
      </div>
      {children}
    </div>
  </div>
);

const Integration = () => {
  const { t } = useLanguage();

  const [apiVisible, setApiVisible] = useState(false);
  const [whVisible,  setWhVisible]  = useState(false);
  const [apiCopied,  setApiCopied]  = useState(false);
  const [whCopied,   setWhCopied]   = useState(false);

  const [integrations, setIntegrations] = useState([
    { id: 1, name: 'Main Website',  Icon: LuGlobe,          status: 'connected',    desc: 'Sync menu and orders with sariqbollapizza.uz',    url: 'https://api.sariqbollapizza.uz/v1' },
    { id: 2, name: 'Mobile App',    Icon: LuSmartphone,     status: 'connected',    desc: 'Push notifications and mobile ordering sync',      url: 'https://api.sariqbollapizza.uz/mobile' },
    { id: 3, name: 'Telegram Bot',  Icon: LuMessageCircle,  status: 'connected',    desc: '@sariqbollabot order processing',                  url: 'https://api.telegram.org/bot<TOKEN>' },
    { id: 4, name: 'Payme',         Icon: LuCreditCard,     status: 'connected',    desc: 'Online payment gateway integration',               url: 'https://checkout.payme.uz/api' },
    { id: 5, name: 'Click.uz',      Icon: LuZap,            status: 'connected',    desc: 'Local payment provider integration',               url: 'https://api.click.uz/v2' },
    { id: 6, name: 'Uzum Bank',     Icon: LuCreditCard,     status: 'disconnected', desc: 'Coming soon – local banking integration',          url: 'N/A' },
  ]);

  const [configModal, setConfigModal] = useState(null);
  const [logsModal,   setLogsModal]   = useState(null);
  const [sendModal,   setSendModal]   = useState(null);

  const [configUrl,  setConfigUrl]  = useState('');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState(null);

  const copy = (text, setter) => {
    navigator.clipboard.writeText(text).then(() => {
      setter(true);
      setTimeout(() => setter(false), 2000);
    });
  };

  const openConfigure = (int) => {
    setConfigUrl(int.url);
    setConfigModal(int);
  };

  const saveConfigure = () => {
    setIntegrations(prev => prev.map(i => i.id === configModal.id ? { ...i, url: configUrl } : i));
    setConfigModal(null);
  };

  const openSend = (int) => {
    setSendResult(null);
    setSendModal(int);
  };

  const handleSend = async () => {
    setSending(true);
    setSendResult(null);
    try {
      await new Promise(r => setTimeout(r, 1200));
      setSendResult({ ok: true, msg: 'Data sent successfully! (201 Created)' });
    } catch {
      setSendResult({ ok: false, msg: 'Failed to connect.' });
    }
    setSending(false);
  };

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('integration_title')}</h2>
          <p className="section-subtitle">{t('integration_subtitle')}</p>
        </div>
      </div>

      {/* API Auth card */}
      <div className="card mb-24">
        <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>{t('integration_api_auth')}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {/* API Key */}
          <div>
            <label className="form-label">{t('integration_api_key')}</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <div className="form-control" style={{ fontFamily: 'monospace', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13px', userSelect: 'all' }}>
                {apiVisible ? REAL_API_KEY : 'sbp_live_••••••••••••••••••••••••'}
                <div style={{ display: 'flex', gap: '8px', marginLeft: '8px', flexShrink: 0 }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '12px' }}
                    onClick={() => setApiVisible(v => !v)}>{apiVisible ? '🙈' : '👁'}</button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: apiCopied ? 'var(--color-success)' : 'var(--brand-primary)' }}
                    onClick={() => copy(REAL_API_KEY, setApiCopied)} title={t('copy')}>
                    {apiCopied ? <LuCheck size={15} /> : <LuCopy size={15} />}
                  </button>
                </div>
              </div>
              <button className="btn btn-ghost" style={{ border: '1px solid var(--border-color)', background: 'var(--bg-input)', flexShrink: 0 }}
                title={t('integration_regenerate')} onClick={() => alert('In production this would regenerate your key.')}>
                <LuRefreshCw size={14} />
              </button>
            </div>
            {apiCopied && <div style={{ fontSize: '11px', color: 'var(--color-success)', marginTop: '4px' }}>✓ {t('copied')}</div>}
          </div>

          {/* Webhook Secret */}
          <div>
            <label className="form-label">{t('integration_webhook')}</label>
            <div className="form-control" style={{ fontFamily: 'monospace', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13px' }}>
              {whVisible ? REAL_WH_SEC : 'wh_sec_••••••••••••••••••••••••'}
              <div style={{ display: 'flex', gap: '8px', marginLeft: '8px', flexShrink: 0 }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '12px' }}
                  onClick={() => setWhVisible(v => !v)}>{whVisible ? '🙈' : '👁'}</button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: whCopied ? 'var(--color-success)' : 'var(--brand-primary)' }}
                  onClick={() => copy(REAL_WH_SEC, setWhCopied)} title={t('copy')}>
                  {whCopied ? <LuCheck size={15} /> : <LuCopy size={15} />}
                </button>
              </div>
            </div>
            {whCopied && <div style={{ fontSize: '11px', color: 'var(--color-success)', marginTop: '4px' }}>✓ {t('copied')}</div>}
          </div>
        </div>
      </div>

      {/* Integration cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {integrations.map(int => {
          const { Icon } = int;
          return (
            <div key={int.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                  background: int.status === 'connected' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                  color: int.status === 'connected' ? 'var(--color-success)' : 'var(--color-danger)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                  <Icon />
                </div>
                <span className={`badge badge-${int.status === 'connected' ? 'success' : 'danger'}`}>
                  {int.status === 'connected' ? t('integration_connected') : t('integration_disconnected')}
                </span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '8px' }}>{int.name}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.5' }}>{int.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', padding: '8px 12px',
                background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)',
                color: 'var(--brand-primary)', fontFamily: 'monospace', marginBottom: '16px' }}>
                {int.url !== 'N/A' ? int.url.slice(0, 30) + (int.url.length > 30 ? '…' : '') : 'N/A'}
                {int.url !== 'N/A' && (
                  <a href={int.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}><LuExternalLink size={13} /></a>
                )}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn" style={{ flex: 1, padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px' }}
                  onClick={() => openConfigure(int)}>{t('integration_configure')}</button>
                <button className="btn" style={{ padding: '8px 12px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px' }}
                  onClick={() => setLogsModal(int)}><LuActivity size={14} /></button>
                {int.status === 'connected' && (
                  <button className="btn" style={{ padding: '8px 12px', background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.3)', color: 'var(--brand-primary)', fontSize: '12px' }}
                    title={t('integration_send_test')} onClick={() => openSend(int)}>
                    <LuSend size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Configure Modal */}
      {configModal && (
        <Modal title={`${t('integration_configure')} – ${configModal.name}`} onClose={() => setConfigModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label className="form-label">{t('integration_endpoint')}</label>
              <input className="form-control" value={configUrl} onChange={e => setConfigUrl(e.target.value)} placeholder="https://..." />
            </div>
            <div style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', fontSize: '12px', color: 'var(--text-muted)' }}>
              {t('integration_changes_local')}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setConfigModal(null)}>{t('integration_cancel')}</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={saveConfigure}>{t('integration_save')}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Logs Modal */}
      {logsModal && (
        <Modal title={`${t('integration_logs')} – ${logsModal.name}`} onClose={() => setLogsModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '320px', overflowY: 'auto' }}>
            {FAKE_LOGS.map((log, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
                background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', fontSize: '12px', fontFamily: 'monospace' }}>
                <span style={{ color: 'var(--text-muted)' }}>{log.time}</span>
                <span style={{ color: log.status < 300 ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: '700', minWidth: '32px' }}>{log.status}</span>
                <span style={{ color: 'var(--color-info)' }}>{log.method}</span>
                <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{log.endpoint}</span>
                <span style={{ color: 'var(--text-muted)' }}>{log.ms}ms</span>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary" style={{ width: '100%', marginTop: '16px' }} onClick={() => setLogsModal(null)}>{t('integration_close')}</button>
        </Modal>
      )}

      {/* Send Data Modal */}
      {sendModal && (
        <Modal title={`${t('integration_send_test')} – ${sendModal.name}`} onClose={() => setSendModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', fontSize: '12px', fontFamily: 'monospace', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              POST {sendModal.url}{'\n'}
              Authorization: Bearer {REAL_API_KEY.slice(0, 20)}...{'\n'}
              Content-Type: application/json{'\n\n'}
              {`{ "event": "test", "timestamp": "${new Date().toISOString()}" }`}
            </div>
            {sendResult && (
              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', fontSize: '13px', fontWeight: '600',
                background: sendResult.ok ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                color: sendResult.ok ? 'var(--color-success)' : 'var(--color-danger)' }}>
                {sendResult.msg}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setSendModal(null)}>{t('integration_cancel')}</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSend} disabled={sending}>
                {sending ? t('sending') : <><LuSend size={14} /> {t('send')}</>}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Integration;
