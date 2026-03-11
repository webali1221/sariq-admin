import React, { useState } from 'react';
import { 
  LuStore, 
  LuUsers, 
  LuMapPin, 
  LuPhone, 
  LuMail, 
  LuClock, 
  LuPlus, 
  LuPencil, 
  LuTrash2, 
  LuChevronRight,
  LuSearch
} from 'react-icons/lu';
import { DEMO_BRANCHES, DEMO_STAFF, fmt } from '../data/demo';

const Branches = () => {
  const [activeTab, setActiveTab] = useState('branches');
  const [search, setSearch] = useState('');

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Branches & Staff</h2>
          <p className="section-subtitle">Manage physical locations and your team members</p>
        </div>
        <button className="btn btn-primary">
          <LuPlus /> {activeTab === 'branches' ? 'Add Branch' : 'Add Staff'}
        </button>
      </div>

      <div className="card mb-24" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', padding: '0 16px' }}>
          <button 
            onClick={() => setActiveTab('branches')}
            style={{ 
              padding: '16px 20px', 
              background: 'none', 
              border: 'none', 
              borderBottom: activeTab === 'branches' ? '2px solid var(--brand-primary)' : '2px solid transparent',
              color: activeTab === 'branches' ? 'var(--brand-primary)' : 'var(--text-secondary)',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <LuStore size={18} /> Branches
          </button>
          <button 
            onClick={() => setActiveTab('staff')}
            style={{ 
              padding: '16px 20px', 
              background: 'none', 
              border: 'none', 
              borderBottom: activeTab === 'staff' ? '2px solid var(--brand-primary)' : '2px solid transparent',
              color: activeTab === 'staff' ? 'var(--brand-primary)' : 'var(--text-secondary)',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <LuUsers size={18} /> Staff Members
          </button>
        </div>

        <div style={{ padding: '16px' }}>
          <div style={{ position: 'relative' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              className="form-control" 
              placeholder={`Search ${activeTab}...`}
              style={{ paddingLeft: '40px' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {activeTab === 'branches' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
          {DEMO_BRANCHES.filter(b => b.name.toLowerCase().includes(search.toLowerCase())).map(branch => (
            <div key={branch.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'rgba(255,107,53,0.1)', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LuStore size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: '800' }}>{branch.name}</h3>
                    <span className={`badge badge-${branch.status === 'active' ? 'success' : 'danger'}`} style={{ marginTop: '4px' }}>{branch.status}</span>
                  </div>
                </div>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><LuPencil /></button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <LuMapPin size={16} color="var(--brand-primary)" /> {branch.address}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <LuPhone size={16} color="var(--brand-primary)" /> {branch.phone}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <LuClock size={16} color="var(--brand-primary)" /> {branch.hours}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '16px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>TODAY'S ORDERS</div>
                  <div style={{ fontSize: '18px', fontWeight: '800' }}>{branch.orders_today}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>TODAY'S REVENUE</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--color-success)' }}>{fmt.currency(branch.revenue_today).replace(" so'm", "")}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: '0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                <th style={{ padding: '16px' }}>Staff Member</th>
                <th style={{ padding: '16px' }}>Role</th>
                <th style={{ padding: '16px' }}>Branch</th>
                <th style={{ padding: '16px' }}>Contact</th>
                <th style={{ padding: '16px' }}>Status</th>
                <th style={{ padding: '16px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_STAFF.filter(s => s.name.toLowerCase().includes(search.toLowerCase())).map(staff => (
                <tr key={staff.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-input)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700' }}>{staff.avatar}</div>
                      <div>
                        <div style={{ fontWeight: '600' }}>{staff.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Joined {staff.joined}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}><span className="badge badge-info">{staff.role}</span></td>
                  <td style={{ padding: '16px' }}>{staff.branch}</td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ fontSize: '12px' }}><LuMail size={12} /> {staff.email}</div>
                    <div style={{ fontSize: '12px', marginTop: '2px' }}><LuPhone size={12} /> {staff.phone}</div>
                  </td>
                  <td style={{ padding: '16px' }}><span className={`badge badge-${staff.status === 'active' ? 'success' : 'danger'}`}>{staff.status}</span></td>
                  <td style={{ padding: '16px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginRight: '10px' }}><LuPencil size={16} /></button>
                    <button style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}><LuTrash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Branches;
