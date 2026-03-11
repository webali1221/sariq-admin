import React, { useState } from 'react';
import { 
  LuSearch, 
  LuFilter, 
  LuChevronRight, 
  LuUser, 
  LuPhone, 
  LuMapPin, 
  LuClock, 
  LuCreditCard,
  LuX
} from 'react-icons/lu';
import { DEMO_ORDERS, DEMO_BRANCHES, fmt } from '../data/demo';

const Orders = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = DEMO_ORDERS.filter(o => {
    const matchesStatus = filter === 'all' || o.status === filter;
    const matchesSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search);
    return matchesStatus && matchesSearch;
  });

  const statuses = ['all', 'new', 'accepted', 'preparing', 'delivered', 'cancelled'];

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Order Management</h2>
          <p className="section-subtitle">Track and update all active orders</p>
        </div>
      </div>

      <div className="card mb-24" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '4px' }}>
            {statuses.map(s => (
              <button 
                key={s} 
                onClick={() => setFilter(s)}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: 'var(--radius-sm)', 
                  border: 'none', 
                  background: filter === s ? 'var(--brand-primary)' : 'none',
                  color: filter === s ? 'white' : 'var(--text-secondary)',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textTransform: 'capitalize'
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              className="form-control" 
              placeholder="Search by customer name or ID..."
              style={{ paddingLeft: '40px' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-ghost" style={{ border: '1px solid var(--border-color)', background: 'none', color: 'var(--text-primary)' }}><LuFilter /> Filters</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
        {filteredOrders.map(order => (
          <div key={order.id} className="card" style={{ padding: '0', overflow: 'hidden', cursor: 'pointer' }} onClick={() => setSelectedOrder(order)}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>#{order.id.split('-')[1]} • {fmt.time(order.created)}</span>
                <div style={{ fontWeight: '700', fontSize: '15px', marginTop: '4px' }}>{order.customer}</div>
              </div>
              <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'preparing' ? 'warning' : order.status === 'cancelled' ? 'danger' : 'info'}`}>
                {order.status}
              </span>
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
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
                <button className="btn" style={{ flex: 1, borderRadius: '0', background: 'rgba(34,197,94,0.1)', color: 'var(--color-success)', borderRight: '1px solid var(--border-color)' }}>Accept</button>
                <button className="btn" style={{ flex: 1, borderRadius: '0', background: 'rgba(239,68,68,0.1)', color: 'var(--color-danger)' }}>Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedOrder && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }} onClick={() => setSelectedOrder(null)}>
          <div className="card" style={{ width: '90%', maxWidth: '500px', padding: '0', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Order #{selectedOrder.id.split('-')[1]}</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setSelectedOrder(null)}><LuX size={24} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700' }}>
                  {selectedOrder.customer.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '16px' }}>{selectedOrder.customer}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}><LuPhone size={12} /> {selectedOrder.phone}</div>
                </div>
              </div>
              
              <div style={{ background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '16px', marginBottom: '24px' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase' }}>Items</div>
                <div style={{ fontSize: '14px', lineHeight: '1.6' }}>{selectedOrder.items}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Status</div>
                  <span className={`badge badge-${selectedOrder.status === 'delivered' ? 'success' : 'info'}`}>{selectedOrder.status}</span>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Total Amount</div>
                  <div style={{ fontWeight: '700' }}>{fmt.currency(selectedOrder.total)}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" style={{ flex: 1 }}>Update Status</button>
                <button className="btn" style={{ background: 'var(--bg-input)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>Print Invoice</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
