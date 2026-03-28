import React, { useState } from 'react';
import { 
  LuStore, LuUsers, LuMapPin, LuPhone, LuMail, LuClock, LuPlus,
  LuPencil, LuSearch, LuX, LuToggleLeft, LuToggleRight
} from 'react-icons/lu';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';
import { useLanguage } from '../i18n/LanguageContext';

// ── Reusable Modal ─────────────────────────────────────────────
const Modal = ({ title, onClose, children }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 1000,
    display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}
    onClick={onClose}>
    <div className="card" style={{ width: '90%', maxWidth: '500px', padding: '28px', maxHeight: '90vh', overflowY: 'auto' }}
      onClick={e => e.stopPropagation()}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{title}</h2>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={onClose}><LuX size={22} /></button>
      </div>
      {children}
    </div>
  </div>
);

// ── Branch Form ────────────────────────────────────────────────
const emptyBranch = { name: '', address: '', phone: '', hours: '', manager: '' };

const BranchForm = ({ initial, onSave, onClose }) => {
  const { t } = useLanguage();
  const [form, setForm] = useState(initial || emptyBranch);
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onSave(form);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div><label className="form-label">{t('branch_form_name')}</label>
        <input className="form-control" placeholder={t('branch_form_name_placeholder')} required value={form.name} onChange={f('name')} /></div>
      <div><label className="form-label">{t('branch_form_address')}</label>
        <input className="form-control" placeholder={t('branch_form_address_placeholder')} value={form.address} onChange={f('address')} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div><label className="form-label">{t('branch_form_phone')}</label>
          <input className="form-control" placeholder="+998 71 ..." value={form.phone} onChange={f('phone')} /></div>
        <div><label className="form-label">{t('branch_form_hours')}</label>
          <input className="form-control" placeholder={t('branch_form_hours_placeholder')} value={form.hours} onChange={f('hours')} /></div>
      </div>
      <div><label className="form-label">{t('branch_form_manager')}</label>
        <input className="form-control" placeholder={t('branch_form_manager_placeholder')} value={form.manager} onChange={f('manager')} /></div>
      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
        <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>{t('cancel')}</button>
        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{t('branch_save')}</button>
      </div>
    </form>
  );
};

// ── Staff Form ─────────────────────────────────────────────────
const emptyStaff = { name: '', role: 'Operator', branch: '', email: '', phone: '' };
const ROLES = ['Admin', 'Manager', 'Operator', 'Cashier'];

const StaffForm = ({ initial, branches, onSave, onClose }) => {
  const { t } = useLanguage();
  const [form, setForm] = useState(initial || emptyStaff);
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onSave(form);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div><label className="form-label">{t('staff_form_name')}</label>
        <input className="form-control" placeholder={t('staff_form_name_placeholder')} required value={form.name} onChange={f('name')} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div><label className="form-label">{t('staff_form_role')}</label>
          <select className="form-control" value={form.role} onChange={f('role')}>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div><label className="form-label">{t('staff_form_branch')}</label>
          <select className="form-control" value={form.branch} onChange={f('branch')}>
            <option value="">{t('staff_all_branches')}</option>
            {branches.map(b => <option key={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>
      <div><label className="form-label">{t('staff_form_email')}</label>
        <input className="form-control" type="email" placeholder={t('staff_form_email_placeholder')} value={form.email} onChange={f('email')} /></div>
      <div><label className="form-label">{t('staff_form_phone')}</label>
        <input className="form-control" placeholder={t('staff_form_phone_placeholder')} value={form.phone} onChange={f('phone')} /></div>
      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
        <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>{t('cancel')}</button>
        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{t('staff_save')}</button>
      </div>
    </form>
  );
};

// ── Main Component ─────────────────────────────────────────────
const Branches = () => {
  const { branches, staff, addBranch, updateBranch, toggleBranchStatus, addStaff, updateStaff, toggleStaffStatus } = useAppData();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('branches');
  const [search, setSearch] = useState('');

  const [showAddBranch, setShowAddBranch] = useState(false);
  const [editBranch, setEditBranch] = useState(null);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [editStaff, setEditStaff] = useState(null);

  const filteredBranches = branches.filter(b => b.name.toLowerCase().includes(search.toLowerCase()));
  const filteredStaff = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    (s.role || '').toLowerCase().includes(search.toLowerCase())
  );

  const tabStyle = (tab) => ({
    padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer',
    borderBottom: activeTab === tab ? '2px solid var(--brand-primary)' : '2px solid transparent',
    color: activeTab === tab ? 'var(--brand-primary)' : 'var(--text-secondary)',
    fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'
  });

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t('branches_title')}</h2>
          <p className="section-subtitle">{t('branches_subtitle')}</p>
        </div>
        <button className="btn btn-primary" onClick={() => activeTab === 'branches' ? setShowAddBranch(true) : setShowAddStaff(true)}>
          <LuPlus /> {activeTab === 'branches' ? t('branches_add_btn') : t('staff_add_btn')}
        </button>
      </div>

      {/* Tabs + Search */}
      <div className="card mb-24" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', padding: '0 16px' }}>
          <button style={tabStyle('branches')} onClick={() => setActiveTab('branches')}>
            <LuStore size={18} /> {t('branches_tab')} ({branches.length})
          </button>
          <button style={tabStyle('staff')} onClick={() => setActiveTab('staff')}>
            <LuUsers size={18} /> {t('staff_tab')} ({staff.length})
          </button>
        </div>
        <div style={{ padding: '16px' }}>
          <div style={{ position: 'relative' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-control"
              placeholder={`${t('search')} ${activeTab === 'branches' ? t('branches_search_placeholder') : t('staff_search_placeholder')}`}
              style={{ paddingLeft: '40px' }}
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Branches grid */}
      {activeTab === 'branches' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
          {filteredBranches.map(branch => (
            <div key={branch.id} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'rgba(255,107,53,0.1)', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LuStore size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: '800' }}>{branch.name}</h3>
                    <span className={`badge badge-${branch.status === 'active' ? 'success' : 'danger'}`} style={{ marginTop: '4px' }}>
                      {branch.status === 'active' ? t('active') : t('inactive')}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                    title={t('edit')} onClick={() => setEditBranch(branch)}><LuPencil size={16} /></button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer',
                    color: branch.status === 'active' ? 'var(--color-success)' : 'var(--color-danger)' }}
                    title={branch.status === 'active' ? t('inactive') : t('active')}
                    onClick={() => toggleBranchStatus(branch.id)}>
                    {branch.status === 'active' ? <LuToggleRight size={20} /> : <LuToggleLeft size={20} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {branch.address && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <LuMapPin size={16} color="var(--brand-primary)" /> {branch.address}
                  </div>
                )}
                {branch.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <LuPhone size={16} color="var(--brand-primary)" /> {branch.phone}
                  </div>
                )}
                {branch.hours && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <LuClock size={16} color="var(--brand-primary)" /> {branch.hours}
                  </div>
                )}
                {branch.manager && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <LuUsers size={16} color="var(--brand-primary)" /> {branch.manager}
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '16px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>{t('branches_today_orders')}</div>
                  <div style={{ fontSize: '18px', fontWeight: '800' }}>{branch.orders_today || 0}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>{t('branches_today_revenue')}</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--color-success)' }}>
                    {fmt.currency(branch.revenue_today || 0).replace(" so'm", "")}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredBranches.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <LuStore size={40} style={{ marginBottom: '12px', opacity: 0.4 }} />
              <div>{t('branches_no_found')}</div>
            </div>
          )}
        </div>
      )}

      {/* Staff table */}
      {activeTab === 'staff' && (
        <div className="card" style={{ padding: '0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '12px' }}>
                <th style={{ padding: '16px' }}>{t('staff_col_member')}</th>
                <th style={{ padding: '16px' }}>{t('staff_col_role')}</th>
                <th style={{ padding: '16px' }}>{t('staff_col_branch')}</th>
                <th style={{ padding: '16px' }}>{t('staff_col_contact')}</th>
                <th style={{ padding: '16px' }}>{t('staff_col_status')}</th>
                <th style={{ padding: '16px' }}>{t('staff_col_actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B35,#a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', color: 'white', flexShrink: 0 }}>
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600' }}>{s.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('staff_joined')} {s.joined || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}><span className="badge badge-info">{s.role}</span></td>
                  <td style={{ padding: '16px' }}>{s.branch || t('staff_all_branches')}</td>
                  <td style={{ padding: '16px' }}>
                    {s.email && <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}><LuMail size={12} /> {s.email}</div>}
                    {s.phone && <div style={{ fontSize: '12px', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}><LuPhone size={12} /> {s.phone}</div>}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span className={`badge badge-${s.status === 'active' ? 'success' : 'danger'}`}>
                      {s.status === 'active' ? t('active') : t('inactive')}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                        title={t('edit')} onClick={() => setEditStaff(s)}><LuPencil size={16} /></button>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer',
                        color: s.status === 'active' ? 'var(--color-success)' : 'var(--color-danger)' }}
                        title={s.status === 'active' ? t('inactive') : t('active')}
                        onClick={() => toggleStaffStatus(s.id)}>
                        {s.status === 'active' ? <LuToggleRight size={20} /> : <LuToggleLeft size={20} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStaff.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>{t('staff_no_found')}</div>
          )}
        </div>
      )}

      {/* Modals */}
      {showAddBranch && (
        <Modal title={t('modal_add_branch')} onClose={() => setShowAddBranch(false)}>
          <BranchForm onSave={addBranch} onClose={() => setShowAddBranch(false)} />
        </Modal>
      )}
      {editBranch && (
        <Modal title={t('modal_edit_branch')} onClose={() => setEditBranch(null)}>
          <BranchForm initial={editBranch} onSave={(data) => updateBranch(editBranch.id, data)} onClose={() => setEditBranch(null)} />
        </Modal>
      )}
      {showAddStaff && (
        <Modal title={t('modal_add_staff')} onClose={() => setShowAddStaff(false)}>
          <StaffForm branches={branches} onSave={addStaff} onClose={() => setShowAddStaff(false)} />
        </Modal>
      )}
      {editStaff && (
        <Modal title={t('modal_edit_staff')} onClose={() => setEditStaff(null)}>
          <StaffForm initial={editStaff} branches={branches} onSave={(data) => updateStaff(editStaff.id, data)} onClose={() => setEditStaff(null)} />
        </Modal>
      )}
    </div>
  );
};

export default Branches;
