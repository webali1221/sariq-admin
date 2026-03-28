import React from 'react';
import { 
  LuShoppingBag, 
  LuUsers, 
  LuStore, 
  LuDollarSign,
  LuClock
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
import { Bar, Doughnut } from 'react-chartjs-2';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';
import { useLanguage } from '../i18n/LanguageContext';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

const Dashboard = () => {
  const { products, orders, branches, staff } = useAppData();
  const { t, lang } = useLanguage();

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
      label: t('nav_orders'),
      data: [420, 580, 490, 620, 850, 980, 740],
      backgroundColor: '#FF6B35',
      borderRadius: 4,
    }]
  };

  const activeBranches = branches.filter(b => b.status === 'active');
  const donutData = {
    labels: activeBranches.map(b => b.name),
    datasets: [{
      data: activeBranches.map(b => b.revenue_today || 1),
      backgroundColor: ['#FF6B35', '#3b82f6', '#a855f7', '#f59e0b', '#22c55e'],
      borderWidth: 0,
    }]
  };

  const todayRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const todayOrders = orders.length;
  const activeStaff = staff.filter(s => s.status === 'active').length;

  const topProducts = [...products]
    .sort((a, b) => (b.sold_today || 0) - (a.sold_today || 0))
    .slice(0, 4);

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('dashboard_title')}</h2>
          <p className="section-subtitle">{t('dashboard_subtitle')}</p>
        </div>
        <div className="badge badge-info"><LuClock size={14} /> {t('dashboard_updated')}</div>
      </div>

      <div className="stat-grid">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255,107,53,0.1)', color: '#FF6B35' }}><LuShoppingBag /></div>
          <div className="stat-info">
            <div className="stat-label">{t('dashboard_today_orders')}</div>
            <div className="stat-value">{todayOrders}</div>
            <div className="badge badge-success">↑ 12%</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}><LuDollarSign /></div>
          <div className="stat-info">
            <div className="stat-label">{t('dashboard_revenue_today')}</div>
            <div className="stat-value">{fmt.currency(todayRevenue).replace(" so'm", "")}</div>
            <div className="badge badge-success">↑ 8%</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}><LuStore /></div>
          <div className="stat-info">
            <div className="stat-label">{t('dashboard_active_branches')}</div>
            <div className="stat-value">{activeBranches.length} / {branches.length}</div>
            {branches.length - activeBranches.length > 0
              ? <div className="badge badge-danger">{branches.length - activeBranches.length} {t('dashboard_offline')}</div>
              : <div className="badge badge-success">{t('dashboard_all_online')}</div>}
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168,85,247,0.1)', color: '#a855f7' }}><LuUsers /></div>
          <div className="stat-info">
            <div className="stat-label">{t('dashboard_total_staff')}</div>
            <div className="stat-value">{activeStaff}</div>
            <div className="badge badge-info">{staff.length} {t('dashboard_total')}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{t('dashboard_weekly_orders')}</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t('dashboard_last_7_days')}</span>
          </div>
          <div style={{ height: '300px' }}><Bar data={barData} options={chartOptions} /></div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{t('dashboard_revenue_by_branch')}</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t('dashboard_today')}</span>
          </div>
          <div style={{ height: '300px' }}>
            {activeBranches.length > 0
              ? <Doughnut data={donutData} options={{ ...chartOptions, cutout: '65%' }} />
              : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>{t('dashboard_no_branch_data')}</div>
            }
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        <div className="card">
          <div className="card-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{t('dashboard_recent_orders')}</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                  <th style={{ padding: '12px' }}>{t('dashboard_order_id')}</th>
                  <th style={{ padding: '12px' }}>{t('dashboard_customer')}</th>
                  <th style={{ padding: '12px' }}>{t('orders_total')}</th>
                  <th style={{ padding: '12px' }}>{t('status')}</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map(order => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                    <td style={{ padding: '12px', fontWeight: '600' }}>#{order.id.split('-')[1]}</td>
                    <td style={{ padding: '12px' }}>{order.customer}</td>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{fmt.currency(order.total)}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'preparing' ? 'warning' : order.status === 'cancelled' ? 'danger' : 'info'}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {orders.length === 0 && (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>{t('dashboard_no_orders')}</div>
            )}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{t('dashboard_top_products')}</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {topProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>🍕</div>
                <div>{t('dashboard_no_products')}</div>
                <div style={{ fontSize: '12px', marginTop: '4px' }}>{t('dashboard_add_products_hint')}</div>
              </div>
            ) : topProducts.map(product => (
              <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                {product.image
                  ? <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
                  : <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>🍕</div>
                }
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>{product.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{product.sold_today} {t('dashboard_sold_today')}</div>
                </div>
                <div style={{ fontWeight: '700', color: 'var(--color-success)' }}>{fmt.currency(product.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
