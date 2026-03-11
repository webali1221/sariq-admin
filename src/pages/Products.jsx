import React, { useState } from 'react';
import { 
  LuSearch, 
  LuPlus, 
  LuPencil, 
  LuTrash2, 
  LuEllipsisVertical, 
  LuCheck, 
  LuX 
} from 'react-icons/lu';
import { DEMO_PRODUCTS, fmt } from '../data/demo';

const Products = () => {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['all', 'Pizza', 'Salads', 'Sides', 'Drinks', 'Desserts'];

  const filteredProducts = DEMO_PRODUCTS.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Products & Menu</h2>
          <p className="section-subtitle">Manage your pizza menu and pricing</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><LuPlus /> Add Product</button>
      </div>

      <div className="card mb-24" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '4px', overflowX: 'auto' }}>
            {categories.map(c => (
              <button 
                key={c} 
                onClick={() => setCategory(c)}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: 'var(--radius-sm)', 
                  border: 'none', 
                  background: category === c ? 'var(--brand-primary)' : 'none',
                  color: category === c ? 'white' : 'var(--text-secondary)',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              className="form-control" 
              placeholder="Search products..."
              style={{ paddingLeft: '40px' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {filteredProducts.map(product => (
          <div key={product.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: '160px', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px' }}>
              {product.icon === 'pizza' ? '🍕' : product.icon === 'salad' ? '🥗' : product.icon === 'bread' ? '🥖' : product.icon === 'coffee' ? '🥤' : '🍰'}
              {product.discount > 0 && (
                <div style={{ position: 'absolute', top: '12px', left: '12px' }} className="badge badge-danger">-{product.discount}% OFF</div>
              )}
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>{product.category}</div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{product.name}</h3>
                </div>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><LuEllipsisVertical /></button>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--brand-primary)' }}>{fmt.currency(product.price)}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Cost: {fmt.currency(product.cost)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-warning)', fontSize: '13px', fontWeight: '600' }}>⭐ {product.rating}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{product.sold_today} sold today</div>
                </div>
              </div>

              <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
                <button className="btn" style={{ flex: 1, padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}><LuPencil size={14} /> Edit</button>
                <button className={`btn`} style={{ flex: 1, padding: '8px', background: product.status === 'active' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', color: product.status === 'active' ? 'var(--color-success)' : 'var(--color-danger)', border: '1px solid transparent' }}>
                  {product.status === 'active' ? <><LuCheck size={14} /> Active</> : <><LuX size={14} /> Hidden</>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }} onClick={() => setIsModalOpen(false)}>
          <div className="card" style={{ width: '90%', maxWidth: '500px', padding: '24px' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800' }}>Add New Product</h2>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setIsModalOpen(false)}><LuX size={24} /></button>
            </div>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div>
                <label className="form-label" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>Product Name</label>
                <input className="form-control" placeholder="e.g. Pepperoni Pizza" required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>Category</label>
                  <select className="form-control" style={{ appearance: 'none' }}>
                    {categories.filter(c => c !== 'all').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label" style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>Initial Price (UZS)</label>
                  <input className="form-control" type="number" placeholder="65000" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Create Product</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
