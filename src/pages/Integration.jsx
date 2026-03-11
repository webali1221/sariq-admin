import React, { useState } from 'react';
import { 
  LuGlobe, 
  LuSmartphone, 
  LuMessageCircle, 
  LuCreditCard, 
  LuZap, 
  LuRefreshCw, 
  LuExternalLink,
  LuCopy
} from 'react-icons/lu';

const Integration = () => {
  const [integrations, setIntegrations] = useState([
    { id: 1, name: 'Main Website', icon: <LuGlobe />, status: 'connected', desc: 'Sync menu and orders with sariqbollapizza.uz', url: 'https://api.sariqbollapizza.uz/v1' },
    { id: 2, name: 'Mobile App', icon: <LuSmartphone />, status: 'connected', desc: 'Push notifications and mobile ordering sync', url: 'https://api.sariqbollapizza.uz/mobile' },
    { id: 3, name: 'Telegram Bot', icon: <LuMessageCircle />, status: 'connected', desc: '@sariqbollabot order processing', url: 'https://api.telegram.org/bot<TOKEN>' },
    { id: 4, name: 'Payme', icon: <LuCreditCard />, status: 'connected', desc: 'Online payment gateway integration', url: 'https://payme.uz/api' },
    { id: 5, name: 'Click.uz', icon: <LuZap />, status: 'connected', desc: 'Local payment provider integration', url: 'https://click.uz/api' },
    { id: 6, name: 'Uzum Bank', icon: <LuCreditCard />, status: 'disconnected', desc: 'Coming soon - local banking integration', url: 'N/A' },
  ]);

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Integration & API</h2>
          <p className="section-subtitle">Connect your pizza business to external services</p>
        </div>
      </div>

      <div className="card mb-24">
        <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>API Authentication</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div>
            <label className="form-label" style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700' }}>API KEY</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <div className="form-control" style={{ fontFamily: 'monospace', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                sbp_live_••••••••••••••••••••••••
                <LuCopy style={{ cursor: 'pointer', color: 'var(--brand-primary)' }} />
              </div>
              <button className="btn btn-ghost" style={{ border: '1px solid var(--border-color)', background: 'var(--bg-input)' }}><LuRefreshCw size={14} /></button>
            </div>
          </div>
          <div>
            <label className="form-label" style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700' }}>WEBHOOK SECRET</label>
            <div className="form-control" style={{ fontFamily: 'monospace', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              wh_sec_••••••••••••••••••••••••
              <LuCopy style={{ cursor: 'pointer', color: 'var(--brand-primary)' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {integrations.map(int => (
          <div key={int.id} className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: int.status === 'connected' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', color: int.status === 'connected' ? 'var(--color-success)' : 'var(--color-danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                {int.icon}
              </div>
              <div className={`badge badge-${int.status === 'connected' ? 'success' : 'danger'}`}>
                {int.status}
              </div>
            </div>
            
            <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '8px' }}>{int.name}</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.5' }}>{int.desc}</p>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', padding: '8px 12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', color: 'var(--brand-primary)', fontFamily: 'monospace' }}>
              {int.url.slice(0, 25)}...
              <LuExternalLink />
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
              <button className="btn" style={{ flex: 1, padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px' }}>Configure</button>
              <button className="btn" style={{ flex: 1, padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px' }}>Logs</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Integration;
