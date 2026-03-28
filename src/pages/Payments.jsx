import React, { useState } from 'react';
import { 
  LuDollarSign, LuCreditCard, LuWallet, LuRefreshCw,
  LuArrowUpRight, LuSearch, LuDownload
} from 'react-icons/lu';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';
import { useLanguage } from '../i18n/LanguageContext';

const exportCSV = (payments) => {
  const headers = ['Payment ID', 'Order ID', 'Branch', 'Amount (UZS)', 'Method', 'Status', 'Date'];
  const rows = payments.map(p => [
    p.id, p.order, p.branch, p.amount, p.method, p.status,
    `${fmt.date(p.date)} ${fmt.time(p.date)}`
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sariq-payments-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

const Payments = () => {
  const { payments, branches } = useAppData();
  const { t } = useLanguage();
  const [search, setSearch] = useState('');

  const filtered = payments.filter(p =>
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.order.toLowerCase().includes(search.toLowerCase()) ||
    p.branch.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = payments.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0);
  const onlineTotal = payments.filter(p => p.status === 'success' && p.method !== 'Cash').reduce((s, p) => s + p.amount, 0);
  const refundTotal = payments.filter(p => p.status === 'refunded').reduce((s, p) => s + p.amount, 0);

  const activeBranches = branches.filter(b => b.status === 'active');

  const payStatusLabel = (s) => {
    if (s === 'success') return t('payments_status_success');
    if (s === 'pending') return t('payments_status_pending');
    if (s === 'refunded') return t('payments_status_refunded');
    return s;
  };

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('payments_title')}</h2>
          <p className="section-subtitle">{t('payments_subtitle')}</p>
        </div>
        <button className="btn btn-primary" onClick={() => exportCSV(payments)}>
          <LuDownload /> {t('payments_export')}
        </button>
      </div>

      <div className="stat-grid">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>{t('payments_total_revenue')}</span>
            <span style={{ color: 'var(--color-success)', fontSize: '12px' }}>↑ 14.2%</span>
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(totalRevenue)}</div>
          <div style={{ height: '4px', background: 'var(--bg-input)', borderRadius: '2px', marginTop: '16px', overflow: 'hidden' }}>
            <div style={{ width: '75%', height: '100%', background: 'var(--color-success)' }}></div>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>{t('payments_online')}</span>
            <LuArrowUpRight size={16} color="var(--color-info)" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(onlineTotal)}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
            {totalRevenue > 0 ? Math.round((onlineTotal / totalRevenue) * 100) : 0}% {t('payments_of_total')}
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>{t('payments_refunds')}</span>
            <LuRefreshCw size={16} color="var(--color-danger)" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(refundTotal)}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
            {payments.filter(p => p.status === 'refunded').length} {t('payments_transactions')}
          </div>
        </div>
      </div>

      {activeBranches.length > 0 && (
        <div className="card mb-24">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800' }}>{t('payments_branch_revenue')}</h3>
            <span className="badge badge-info">{t('payments_today')}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {activeBranches.map(branch => (
              <div key={branch.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                  <span style={{ fontWeight: '600' }}>{branch.name} Branch</span>
                  <span>{fmt.currency(branch.revenue_today || 0)} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>/ {t('payments_target_reached')}</span></span>
                </div>
                <div style={{ height: '6px', background: 'var(--bg-input)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${Math.min(((branch.revenue_today || 0) / 6000000) * 100, 100)}%`,
                    height: '100%', background: 'var(--brand-primary)', boxShadow: 'var(--shadow-glow)'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800' }}>{t('payments_recent')}</h3>
          <div style={{ position: 'relative', width: '250px' }}>
            <LuSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-control" placeholder={t('payments_search_placeholder')} value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '32px', padding: '8px 8px 8px 32px', fontSize: '12px' }} />
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                <th style={{ padding: '16px' }}>{t('payments_id')}</th>
                <th style={{ padding: '16px' }}>{t('payments_order_id')}</th>
                <th style={{ padding: '16px' }}>{t('payments_branch')}</th>
                <th style={{ padding: '16px' }}>{t('payments_amount')}</th>
                <th style={{ padding: '16px' }}>{t('payments_method')}</th>
                <th style={{ padding: '16px' }}>{t('status')}</th>
                <th style={{ padding: '16px' }}>{t('payments_date')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(pay => (
                <tr key={pay.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                  <td style={{ padding: '16px', fontWeight: '700' }}>{pay.id}</td>
                  <td style={{ padding: '16px', color: 'var(--brand-primary)' }}>{pay.order}</td>
                  <td style={{ padding: '16px' }}>{pay.branch}</td>
                  <td style={{ padding: '16px', fontWeight: '700' }}>{fmt.currency(pay.amount)}</td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {pay.method === 'Cash' ? <LuWallet size={14} /> : <LuCreditCard size={14} />}
                      {pay.method}
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span className={`badge badge-${pay.status === 'success' ? 'success' : pay.status === 'pending' ? 'warning' : 'danger'}`}>
                      {payStatusLabel(pay.status)}
                    </span>
                  </td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '12px' }}>{fmt.date(pay.date)} {fmt.time(pay.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>{t('payments_no_found')}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payments;
