import React from 'react';
import { 
  LuTrendingUp, 
  LuShoppingBag, 
  LuUsers, 
  LuStore, 
  LuDollarSign,
  LuClock,
  LuChevronRight
} from 'react-icons/lu';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement, 
  PointElement, 
  LineElement, 
  Filler 
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { DEMO_ORDERS, DEMO_BRANCHES, DEMO_PRODUCTS, fmt } from '../data/demo';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

const Dashboard = () => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#9090a8', font: { size: 10 } } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#9090a8' } },
      y: { grid: { color: '#2a2a38' }, ticks: { color: '#9090a8' } }
    }
  };

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Orders',
      data: [420, 580, 490, 620, 850, 980, 740],
      backgroundColor: '#FF6B35',
      borderRadius: 4,
    }]
  };

  const donutData = {
    labels: ['Yunusabad', 'Chilonzor', 'Mirzo Ulugbek', 'Shayxontohur'],
    datasets: [{
      data: [45, 30, 20, 5],
      backgroundColor: ['#FF6B35', '#3b82f6', '#a855f7', '#f59e0b'],
      borderWidth: 0,
    }]
  };

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Dashboard Overview</h2>
          <p className="section-subtitle">Real-time performance metrics</p>
        </div>
        <div className="badge badge-info"><LuClock size={14} /> Last updated: Just now</div>
      </div>

      <div className="stat-grid">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255,107,53,0.1)', color: '#FF6B35' }}><LuShoppingBag /></div>
          <div className="stat-info">
            <div className="stat-label">Today's Orders</div>
            <div className="stat-value">147</div>
            <div className="badge badge-success">↑ 12%</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}><LuDollarSign /></div>
          <div className="stat-info">
            <div className="stat-label">Revenue Today</div>
            <div className="stat-value">{fmt.currency(12450000).replace(" so'm", "")}</div>
            <div className="badge badge-success">↑ 8%</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}><LuStore /></div>
          <div className="stat-info">
            <div className="stat-label">Active Branches</div>
            <div className="stat-value">3 / 4</div>
            <div className="badge badge-danger">1 Offline</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}><LuUsers /></div>
          <div className="stat-info">
            <div className="stat-label">Total Staff</div>
            <div className="stat-value">32</div>
            <div className="badge badge-info">2 New</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Weekly Orders Trend</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Last 7 Days</span>
          </div>
          <div style={{ height: '300px' }}><Bar data={barData} options={chartOptions} /></div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Revenue by Branch</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>This Month</span>
          </div>
          <div style={{ height: '300px' }}><Doughnut data={donutData} options={{ ...chartOptions, cutout: '65%' }} /></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Recent Orders</h3>
            <button className="btn-ghost" style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontSize: '12px', cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                  <th style={{ padding: '12px' }}>Order ID</th>
                  <th style={{ padding: '12px' }}>Customer</th>
                  <th style={{ padding: '12px' }}>Total</th>
                  <th style={{ padding: '12px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_ORDERS.slice(0, 5).map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                    <td style={{ padding: '12px', fontWeight: '600' }}>#{order.id.split('-')[1]}</td>
                    <td style={{ padding: '12px' }}>{order.customer}</td>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{fmt.currency(order.total)}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'preparing' ? 'warning' : 'info'}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Top Products</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {DEMO_PRODUCTS.sort((a, b) => b.sold_today - a.sold_today).slice(0, 4).map(product => (
              <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '24px' }}>🍕</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>{product.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{product.sold_today} sold today</div>
                </div>
                <div style={{ fontWeight: '700', color: 'var(--color-success)' }}>{fmt.currency(product.price * product.sold_today).replace(" so'm", "")}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
