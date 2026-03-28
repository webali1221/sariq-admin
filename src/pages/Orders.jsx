import React, { useState } from 'react';
import { 
  LuSearch, LuX, LuPrinter, LuChevronDown, LuPhone
} from 'react-icons/lu';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';
import { useLanguage } from '../i18n/LanguageContext';

const STATUS_FLOW = ['new', 'accepted', 'preparing', 'delivered'];
const STATUSES = ['all', 'new', 'accepted', 'preparing', 'delivered', 'cancelled'];

const statusBadge = (s) => {
  if (s === 'delivered') return 'badge-success';
  if (s === 'preparing') return 'badge-warning';
  if (s === 'cancelled') return 'badge-danger';
  return 'badge-info';
};

const nextStatus = (current) => {
  const idx = STATUS_FLOW.indexOf(current);
  if (idx === -1 || idx === STATUS_FLOW.length - 1) return current;
  return STATUS_FLOW[idx + 1];
};

const printInvoice = (order) => {
  const w = window.open('', '_blank', 'width=600,height=700');
  w.document.write(`<!DOCTYPE html><html><head><title>Invoice #${order.id}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; color: #000; background: #fff; }
    h1 { font-size: 24px; margin-bottom: 4px; }
    .sub { color: #666; font-size: 13px; margin-bottom: 32px; }
    .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; font-size: 14px; }
    .total { font-size: 18px; font-weight: bold; margin-top: 16px; }
    .badge { display: inline-block; padding: 2px 10px; border-radius: 20px; background: #eee; font-size: 12px; }
    .logo { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
    @media print { body { padding: 20px; } }
  </style></head><body>
  <div class="logo">🍕 Sariq Bolla Pizza</div>
  <h1>Invoice</h1>
  <div class="sub">Order #${order.id} &bull; ${fmt.date(order.created)} ${fmt.time(order.created)}</div>
  <div class="row"><span><b>Customer</b></span><span>${order.customer}</span></div>
  <div class="row"><span><b>Phone</b></span><span>${order.phone}</span></div>
  <div class="row"><span><b>Branch</b></span><span>${order.branch}</span></div>
  <div class="row"><span><b>Type</b></span><span>${order.type}</span></div>
  <div class="row"><span><b>Payment</b></span><span>${order.payment}</span></div>
  <div class="row"><span><b>Status</b></span><span class="badge">${order.status}</span></div>
  <div class="row" style="margin-top:16px;"><span><b>Items</b></span></div>
  <div style="padding:12px 0;border-bottom:1px solid #eee;font-size:14px;">${order.items}</div>
  <div class="row total"><span>Total</span><span>${fmt.currency(order.total)}</span></div>
  <div style="margin-top:40px;font-size:11px;color:#999;text-align:center;">Thank you for choosing Sariq Bolla Pizza!</div>
  <script>window.onload=()=>{ window.print(); }</script>
  </body></html>`);
  w.document.close();
};

const Orders = () => {
  const { orders, updateOrderStatus } = useAppData();
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusLabel = (s) => {
    const map = {
      all: t('all'),
      new: t('orders_status_new'),
      accepted: t('orders_status_accepted'),
      preparing: t('orders_status_preparing'),
      delivered: t('orders_status_delivered'),
      cancelled: t('orders_status_cancelled'),
    };
    return map[s] || s;
  };

  const filtered = orders.filter(o => {
    const matchStatus = filter === 'all' || o.status === filter;
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search);
    return matchStatus && matchSearch;
  });

  const displayOrder = selectedOrder ? orders.find(o => o.id === selectedOrder.id) || selectedOrder : null;

  const handleUpdateStatus = () => {
    if (!displayOrder) return;
    const ns = nextStatus(displayOrder.status);
    if (ns !== displayOrder.status) {
      updateOrderStatus(displayOrder.id, ns);
    }
  };

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('orders_title')}</h2>
          <p className="section-subtitle">{t('orders_subtitle')}</p>
        </div>
        <div className="badge badge-info">{filtered.length} {t('orders_count')}</div>
      </div>

      {/* Filter bar */}
      <div className="card mb-24" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '4px', flexWrap: 'wrap', gap: '4px' }}>
            {STATUSES.map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '8px 14px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
                background: filter === s ? 'var(--brand-primary)' : 'none',
                color: filter === s ? 'white' : 'var(--text-secondary)',
                fontSize: '12px', fontWeight: '600', textTransform: 'capitalize'
              }}>{statusLabel(s)}</button>
            ))}
          </div>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-control" placeholder={t('orders_search_placeholder')}
              style={{ paddingLeft: '40px' }} value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Order cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
        {filtered.map(order => (
          <div key={order.id} className="card" style={{ padding: '0', overflow: 'hidden', cursor: 'pointer' }}
            onClick={() => setSelectedOrder(order)}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>
                  #{order.id.split('-')[1]} • {fmt.time(order.created)}
                </span>
                <div style={{ fontWeight: '700', fontSize: '15px', marginTop: '4px' }}>{order.customer}</div>
              </div>
              <span className={`badge ${statusBadge(order.status)}`}>{statusLabel(order.status)}</span>
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px',
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {order.items}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span className="badge" style={{ background: 'var(--bg-input)', color: 'var(--text-secondary)' }}>{order.type}</span>
                  <span className="badge" style={{ background: 'var(--bg-input)', color: 'var(--text-secondary)' }}>{order.payment}</span>
                </div>
                <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--brand-primary)' }}>{fmt.currency(order.total)}</div>
              </div>
            </div>
            {order.status === 'new' && (
              <div style={{ display: 'flex', borderTop: '1px solid var(--border-color)' }}>
                <button className="btn" style={{ flex: 1, borderRadius: '0', background: 'rgba(34,197,94,0.1)', color: 'var(--color-success)', borderRight: '1px solid var(--border-color)' }}
                  onClick={(e) => { e.stopPropagation(); updateOrderStatus(order.id, 'accepted'); }}>{t('orders_accept')}</button>
                <button className="btn" style={{ flex: 1, borderRadius: '0', background: 'rgba(239,68,68,0.1)', color: 'var(--color-danger)' }}
                  onClick={(e) => { e.stopPropagation(); updateOrderStatus(order.id, 'cancelled'); }}>{t('orders_reject')}</button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            {t('orders_no_match')}
          </div>
        )}
      </div>

      {/* Order detail modal */}
      {displayOrder && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}
          onClick={() => setSelectedOrder(null)}>
          <div className="card" style={{ width: '90%', maxWidth: '500px', padding: '0', overflow: 'hidden' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700' }}>{t('orders_modal_title')} #{displayOrder.id.split('-')[1]}</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setSelectedOrder(null)}><LuX size={22} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '18px' }}>
                  {displayOrder.customer.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '16px' }}>{displayOrder.customer}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <LuPhone size={12} /> {displayOrder.phone}
                  </div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '16px', marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase' }}>{t('orders_items')}</div>
                <div style={{ fontSize: '14px', lineHeight: '1.6' }}>{displayOrder.items}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>{t('status')}</div>
                  <span className={`badge ${statusBadge(displayOrder.status)}`}>{statusLabel(displayOrder.status)}</span>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>{t('orders_branch')}</div>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>{displayOrder.branch}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>{t('orders_total')}</div>
                  <div style={{ fontWeight: '700', color: 'var(--brand-primary)' }}>{fmt.currency(displayOrder.total)}</div>
                </div>
              </div>

              {displayOrder.status !== 'cancelled' && displayOrder.status !== 'delivered' && (
                <div style={{ marginBottom: '12px', padding: '12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>
                    {t('orders_next_step')} → <b style={{ color: 'var(--brand-primary)' }}>{statusLabel(nextStatus(displayOrder.status))}</b>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {STATUS_FLOW.map((s, idx) => (
                      <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px',
                        background: STATUS_FLOW.indexOf(displayOrder.status) >= idx ? 'var(--brand-primary)' : 'var(--border-color)' }} />
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" style={{ flex: 1 }}
                  disabled={displayOrder.status === 'delivered' || displayOrder.status === 'cancelled'}
                  onClick={handleUpdateStatus}>
                  <LuChevronDown size={16} /> {t('orders_update_status')}
                </button>
                <button className="btn" style={{ background: 'var(--bg-input)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
                  onClick={() => printInvoice(displayOrder)}>
                  <LuPrinter size={16} /> {t('orders_print_invoice')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
