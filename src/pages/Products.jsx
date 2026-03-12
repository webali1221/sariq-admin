import React, { useState, useRef } from 'react';
import { 
  LuSearch, LuPlus, LuPencil, LuCheck, LuX, LuImage, LuToggleLeft, LuToggleRight
} from 'react-icons/lu';
import { useAppData } from '../context/AppDataContext';
import { fmt } from '../data/demo';

const CATEGORIES = ['Pizza', 'Salads', 'Sides', 'Drinks', 'Desserts'];

const emptyForm = { name: '', category: 'Pizza', price: '', cost: '', discount: '', image: null };

const ProductModal = ({ title, initial, onClose, onSave }) => {
  const [form, setForm] = useState(initial || emptyForm);
  const [preview, setPreview] = useState(initial?.image || null);
  const imgRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target.result;
      setPreview(base64);
      setForm(f => ({ ...f, image: base64 }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    onSave({
      ...form,
      price: Number(form.price),
      cost: Number(form.cost) || 0,
      discount: Number(form.discount) || 0,
    });
    onClose();
  };

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div className="card" style={{ width: '90%', maxWidth: '520px', padding: '28px', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{title}</h2>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={onClose}><LuX size={22} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Image upload */}
          <div>
            <label className="form-label">Product Image</label>
            <div
              onClick={() => imgRef.current.click()}
              style={{
                width: '100%', height: '160px', border: '2px dashed var(--border-color)',
                borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer', overflow: 'hidden',
                background: 'var(--bg-input)', position: 'relative'
              }}
            >
              {preview
                ? <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <LuImage size={32} style={{ marginBottom: '8px' }} />
                    <div style={{ fontSize: '13px' }}>Click to upload image</div>
                  </div>
              }
            </div>
            <input ref={imgRef} type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />
          </div>

          <div>
            <label className="form-label">Product Name *</label>
            <input className="form-control" placeholder="e.g. Pepperoni Pizza" required
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="form-label">Category</label>
              <select className="form-control" value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Discount (%)</label>
              <input className="form-control" type="number" min="0" max="100" placeholder="0"
                value={form.discount} onChange={e => setForm(f => ({ ...f, discount: e.target.value }))} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label className="form-label">Price (UZS) *</label>
              <input className="form-control" type="number" min="0" placeholder="65000" required
                value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
            </div>
            <div>
              <label className="form-label">Cost (UZS)</label>
              <input className="form-control" type="number" min="0" placeholder="22000"
                value={form.cost} onChange={e => setForm(f => ({ ...f, cost: e.target.value }))} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Products = () => {
  const { products, addProduct, updateProduct, toggleProductStatus } = useAppData();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const allCategories = ['all', ...CATEGORIES];

  const filtered = products.filter(p => {
    const matchCat = category === 'all' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page-body">
      <div className="section-header">
        <div>
          <h2 className="section-title">Products & Menu</h2>
          <p className="section-subtitle">Manage your pizza menu and pricing</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}><LuPlus /> Add Product</button>
      </div>

      {/* Filters */}
      <div className="card mb-24" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '4px', flexWrap: 'wrap', gap: '4px' }}>
            {allCategories.map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{
                padding: '8px 16px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
                background: category === c ? 'var(--brand-primary)' : 'none',
                color: category === c ? 'white' : 'var(--text-secondary)',
                fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap'
              }}>{c}</button>
            ))}
          </div>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <LuSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-control" placeholder="Search products..." style={{ paddingLeft: '40px' }}
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🍕</div>
          <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>No products yet</div>
          <div style={{ fontSize: '14px', marginBottom: '24px' }}>Add your first product using the button above</div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}><LuPlus /> Add Product</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {filtered.map(product => (
            <div key={product.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '180px', background: 'var(--bg-input)', overflow: 'hidden' }}>
                {product.image
                  ? <img src={product.image} alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px' }}>🍕</div>
                }
                {product.discount > 0 && (
                  <div style={{ position: 'absolute', top: '12px', left: '12px' }} className="badge badge-danger">-{product.discount}% OFF</div>
                )}
                <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                  <span className={`badge badge-${product.status === 'active' ? 'success' : 'danger'}`}>
                    {product.status}
                  </span>
                </div>
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>{product.category}</div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>{product.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--brand-primary)' }}>{fmt.currency(product.price)}</div>
                    {product.cost > 0 && <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Cost: {fmt.currency(product.cost)}</div>}
                  </div>
                  {product.rating > 0 && (
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: 'var(--color-warning)', fontSize: '13px', fontWeight: '600' }}>⭐ {product.rating}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{product.sold_today} sold today</div>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn" style={{ flex: 1, padding: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px' }}
                    onClick={() => setEditProduct(product)}>
                    <LuPencil size={14} /> Edit
                  </button>
                  <button className="btn" style={{
                    flex: 1, padding: '8px', fontSize: '12px',
                    background: product.status === 'active' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                    color: product.status === 'active' ? 'var(--color-success)' : 'var(--color-danger)',
                    border: '1px solid transparent'
                  }}
                    onClick={() => toggleProductStatus(product.id)}>
                    {product.status === 'active'
                      ? <><LuToggleRight size={14} /> Active</>
                      : <><LuToggleLeft size={14} /> Inactive</>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <ProductModal
          title="Add New Product"
          onClose={() => setShowAdd(false)}
          onSave={addProduct}
        />
      )}

      {editProduct && (
        <ProductModal
          title="Edit Product"
          initial={editProduct}
          onClose={() => setEditProduct(null)}
          onSave={(data) => updateProduct(editProduct.id, data)}
        />
      )}
    </div>
  );
};

export default Products;
