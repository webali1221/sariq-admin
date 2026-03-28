import React from 'react';
import { 
  LuCalendar, LuDownload, LuExternalLink
} from 'react-icons/lu';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler 
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';
import { useLanguage } from '../i18n/LanguageContext';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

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

const stackData = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    { label: 'Yunusabad',      data: [380, 420, 490, 380, 450, 520], backgroundColor: '#FF6B35' },
    { label: 'Chilonzor',     data: [310, 340, 410, 320, 380, 440], backgroundColor: '#3b82f6' },
    { label: 'Mirzo Ulugbek', data: [240, 270, 330, 262, 290, 360], backgroundColor: '#a855f7' },
  ]
};

const categoryData = {
  labels: ['Pizza', 'Drinks', 'Sides', 'Salads', 'Desserts'],
  datasets: [{
    data: [58, 15, 14, 9, 4],
    backgroundColor: ['#FF6B35', '#3b82f6', '#a855f7', '#22c55e', '#f59e0b'],
    borderWidth: 0,
  }]
};

const Reports = () => {
  const { orders, products } = useAppData();
  const { t } = useLanguage();

  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? Math.round(orders.reduce((s, o) => s + o.total, 0) / totalOrders) : 0;

  const topProducts = [...products]
    .sort((a, b) => (b.sold_today || 0) - (a.sold_today || 0))
    .slice(0, 8);

  const handlePDFExport = () => {
    window.print();
  };

  return (
    <div className="page-body" id="reports-content">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('reports_title')}</h2>
          <p className="section-subtitle">{t('reports_subtitle')}</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost" style={{ border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}>
            <LuCalendar /> {t('reports_last_30')}
          </button>
          <button className="btn btn-primary" onClick={handlePDFExport}>
            <LuDownload /> {t('reports_pdf')}
          </button>
        </div>
      </div>

      <div className="stat-grid">
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>{t('reports_total_orders')}</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>{totalOrders.toLocaleString()}</div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>↑ 14% {t('reports_vs_last')}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>{t('reports_avg_value')}</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>{fmt.currency(avgOrderValue).replace(" so'm", "")}</div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>↑ 3.5% {t('reports_vs_last')}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>{t('reports_products_menu')}</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>{products.length}</div>
          <div style={{ color: products.filter(p => p.status === 'active').length > 0 ? 'var(--color-success)' : 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>
            {products.filter(p => p.status === 'active').length} {t('reports_active')}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>{t('reports_monthly_trend')}</h3>
          <div style={{ height: '300px' }}>
            <Bar data={stackData} options={{ ...chartOptions, scales: { ...chartOptions.scales, x: { stacked: true }, y: { stacked: true } } }} />
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>{t('reports_revenue_category')}</h3>
          <div style={{ height: '300px' }}>
            <Doughnut data={categoryData} options={{ ...chartOptions, cutout: '65%' }} />
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800' }}>{t('reports_product_perf')}</h3>
          <LuExternalLink style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
        </div>
        {topProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
            {t('reports_no_products')}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                  <th style={{ padding: '16px' }}>{t('reports_product')}</th>
                  <th style={{ padding: '16px' }}>{t('reports_category')}</th>
                  <th style={{ padding: '16px' }}>{t('reports_sold_today')}</th>
                  <th style={{ padding: '16px' }}>{t('reports_price')}</th>
                  <th style={{ padding: '16px' }}>{t('reports_margin')}</th>
                  <th style={{ padding: '16px' }}>{t('status')}</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map(p => {
                  const margin = p.cost > 0 ? Math.round(((p.price - p.cost) / p.price) * 100) : 0;
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                      <td style={{ padding: '16px', fontWeight: '600' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {p.image
                            ? <img src={p.image} alt={p.name} style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover' }} />
                            : <span style={{ fontSize: '20px' }}>🍕</span>
                          }
                          {p.name}
                        </div>
                      </td>
                      <td style={{ padding: '16px' }}>{p.category}</td>
                      <td style={{ padding: '16px' }}>{p.sold_today || 0}</td>
                      <td style={{ padding: '16px', fontWeight: '700', color: 'var(--color-success)' }}>{fmt.currency(p.price)}</td>
                      <td style={{ padding: '16px' }}>
                        {p.cost > 0
                          ? <span className={`badge badge-${margin > 40 ? 'success' : 'warning'}`}>{margin}%</span>
                          : <span className="badge badge-muted">N/A</span>
                        }
                      </td>
                      <td style={{ padding: '16px' }}>
                        <span className={`badge badge-${p.status === 'active' ? 'success' : 'danger'}`}>
                          {p.status === 'active' ? t('active') : t('inactive')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
