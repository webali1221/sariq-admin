import React, { useState } from 'react';
import { 
  LuDollarSign, 
  LuCreditCard, 
  LuWallet, 
  LuRefreshCw, 
  LuArrowUpRight, 
  LuArrowDownLeft, 
  LuSearch, 
  LuDownload,
  LuExternalLink
} from 'react-icons/lu';
import { DEMO_PAYMENTS, DEMO_BRANCHES, fmt } from '../data/demo';

const Payments = () => {
  const [search, setSearch] = useState('');

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Payments & Accounting</h2>
          <p className="section-subtitle">Monitor transactions and branch revenue</p>
        </div>
        <button className="btn btn-primary"><LuDownload /> Export Report</button>
      </div>

      <div className="stat-grid">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>TOTAL REVENUE (TODAY)</span>
            <span style={{ color: 'var(--color-success)', fontSize: '12px' }}>+14.2% ↑</span>
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(12450000)}</div>
          <div style={{ height: '4px', background: 'var(--bg-input)', borderRadius: '2px', marginTop: '16px', overflow: 'hidden' }}>
            <div style={{ width: '75%', height: '100%', background: 'var(--color-success)' }}></div>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>ONLINE PAYMENTS</span>
            <LuArrowUpRight size={16} color="var(--color-info)" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(8920000)}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>72% of total revenue</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>TOTAL REFUNDS</span>
            <LuRefreshCw size={16} color="var(--color-danger)" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>{fmt.currency(345000)}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>4 transactions today</div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="card-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800' }}>Branch Revenue Progress</h3>
          <span className="badge badge-info">Today</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {DEMO_BRANCHES.filter(b => b.status === 'active').map(branch => (
            <div key={branch.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                <span style={{ fontWeight: '600' }}>{branch.name} Branch</span>
                <span>{fmt.currency(branch.revenue_today)} <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>/ target reached</span></span>
              </div>
              <div style={{ height: '6px', background: 'var(--bg-input)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${Math.min((branch.revenue_today / 6000000) * 100, 100)}%`, 
                  height: '100%', 
                  background: 'var(--brand-primary)',
                  boxShadow: 'var(--shadow-glow)'
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800' }}>Recent Transactions</h3>
          <div style={{ position: 'relative', width: '250px' }}>
            <LuSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-control" placeholder="Search payments..." style={{ paddingLeft: '32px', paddingBottom: '8px', paddingTop: '8px', fontSize: '12px' }} />
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                <th style={{ padding: '16px' }}>Payment ID</th>
                <th style={{ padding: '16px' }}>Order ID</th>
                <th style={{ padding: '16px' }}>Branch</th>
                <th style={{ padding: '16px' }}>Amount</th>
                <th style={{ padding: '16px' }}>Method</th>
                <th style={{ padding: '16px' }}>Status</th>
                <th style={{ padding: '16px' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_PAYMENTS.map(pay => (
                <tr key={pay.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                  <td style={{ padding: '16px', fontWeight: '700', color: 'var(--text-primary)' }}>{pay.id}</td>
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
                      {pay.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '12px' }}>{fmt.date(pay.date)} {fmt.time(pay.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payments;
