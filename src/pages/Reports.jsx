import React from 'react';
import { 
  LuTrendingUp, 
  LuChartPie, 
  LuChartBar, 
  LuCalendar, 
  LuDownload,
  LuExternalLink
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
import { DEMO_PRODUCTS, fmt } from '../data/demo';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

const Reports = () => {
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
      { label: 'Yunusabad', data: [380, 420, 490, 380, 450, 520], backgroundColor: '#FF6B35' },
      { label: 'Chilonzor', data: [310, 340, 410, 320, 380, 440], backgroundColor: '#3b82f6' },
      { label: 'MU', data: [240, 270, 330, 262, 290, 360], backgroundColor: '#a855f7' },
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

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Reports & Analytics</h2>
          <p className="section-subtitle">In-depth performance insights over time</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost" style={{ border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}><LuCalendar /> Last 30 Days</button>
          <button className="btn btn-primary"><LuDownload /> PDF Export</button>
        </div>
      </div>

      <div className="stat-grid">
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>TOTAL ORDERS (MO)</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>4,218</div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>↑ 14% vs last month</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>AVG ORDER VALUE</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>{fmt.currency(73980).replace(" so'm", "")}</div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>↑ 3.5% vs last month</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>CUSTOMER RATING</div>
          <div style={{ fontSize: '28px', fontWeight: '800' }}>4.8 ★</div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>+0.2 points increase</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>Monthly Orders Trend</h3>
          <div style={{ height: '300px' }}><Bar data={stackData} options={{ ...chartOptions, scales: { ...chartOptions.scales, x: { stacked: true }, y: { stacked: true } } }} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '20px' }}>Revenue by Category</h3>
          <div style={{ height: '300px' }}><Doughnut data={categoryData} options={{ ...chartOptions, cutout: '65%' }} /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800' }}>Product Performance Detailed</h3>
          <LuExternalLink style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                <th style={{ padding: '16px' }}>Product</th>
                <th style={{ padding: '16px' }}>Sold Today</th>
                <th style={{ padding: '16px' }}>Revenue</th>
                <th style={{ padding: '16px' }}>Margin</th>
                <th style={{ padding: '16px' }}>Rating</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_PRODUCTS.sort((a,b) => b.sold_today - a.sold_today).slice(0, 8).map(p => {
                const margin = Math.round(((p.price - p.cost) / p.price) * 100);
                return (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                    <td style={{ padding: '16px', fontWeight: '600' }}>{p.name}</td>
                    <td style={{ padding: '16px' }}>{p.sold_today}</td>
                    <td style={{ padding: '16px', fontWeight: '700', color: 'var(--color-success)' }}>{fmt.currency(p.price * p.sold_today)}</td>
                    <td style={{ padding: '16px' }}>
                      <span className={`badge badge-${margin > 40 ? 'success' : 'warning'}`}>{margin}%</span>
                    </td>
                    <td style={{ padding: '16px' }}>★ {p.rating}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
