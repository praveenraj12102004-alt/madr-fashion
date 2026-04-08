import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiDownload, FiPackage, FiUsers, FiLogOut, FiRefreshCw } from 'react-icons/fi';
import { productService, contactService } from '../services/api';
import './Admin.css';

const FALLBACK_PRODUCTS = [
  { id:1, name:'Classic White Essential', price:899,  imageUrl:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300', color:'White', isNewArrival:true,  isBestSeller:true  },
  { id:2, name:'Midnight Black Tee',      price:999,  imageUrl:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300', color:'Black', isNewArrival:true,  isBestSeller:false },
  { id:3, name:'Stone Grey Comfort',      price:849,  imageUrl:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=300', color:'Grey',  isNewArrival:false, isBestSeller:true  },
];

const DEFAULT_FORM = { name:'', price:'', imageUrl:'', description:'', color:'', isNewArrival:false, isBestSeller:false };

// Password is checked only client-side for demo security — move to backend auth for production
const ADMIN_PASSWORD = 'madr2024';

export default function Admin() {
  const [authed,     setAuthed]     = useState(false);
  const [password,   setPassword]   = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab,        setTab]        = useState('products');
  const [products,   setProducts]   = useState([]);
  const [contacts,   setContacts]   = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [showForm,   setShowForm]   = useState(false);
  const [editingId,  setEditingId]  = useState(null);
  const [form,       setForm]       = useState(DEFAULT_FORM);
  const [saveMsg,    setSaveMsg]    = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) { setAuthed(true); setLoginError(''); }
    else { setLoginError('Incorrect password. Please try again.'); }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll();
      setProducts(res.data?.length ? res.data : FALLBACK_PRODUCTS);
    } catch { setProducts(FALLBACK_PRODUCTS); }
    finally { setLoading(false); }
  };

  const loadContacts = async () => {
    setLoading(true);
    try {
      const res = await contactService.getAll();
      setContacts(res.data || []);
    } catch { setContacts([]); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (authed) { loadProducts(); loadContacts(); }
  }, [authed]);

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.imageUrl) {
      setSaveMsg('Please fill in Name, Price, and Image URL.'); return;
    }
    try {
      const payload = { ...form, price: parseFloat(form.price) };
      if (editingId) await productService.update(editingId, payload);
      else           await productService.create(payload);
      setSaveMsg(editingId ? 'Product updated!' : 'Product added!');
      setShowForm(false); setEditingId(null); setForm(DEFAULT_FORM);
      loadProducts();
    } catch {
      // Offline demo: update local state
      if (!editingId) {
        setProducts(prev => [...prev, { ...form, id: Date.now(), price: parseFloat(form.price) }]);
      } else {
        setProducts(prev => prev.map(p => p.id === editingId ? { ...p, ...form, price: parseFloat(form.price) } : p));
      }
      setSaveMsg('Saved locally (backend offline).');
      setShowForm(false); setEditingId(null); setForm(DEFAULT_FORM);
    }
    setTimeout(() => setSaveMsg(''), 3000);
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name, price: p.price, imageUrl: p.imageUrl || p.image_url || '',
      description: p.description || '', color: p.color || '',
      isNewArrival: !!(p.isNewArrival || p.is_new_arrival),
      isBestSeller: !!(p.isBestSeller || p.is_best_seller),
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try { await productService.delete(id); } catch {}
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleExportExcel = async () => {
    try {
      const res = await contactService.exportExcel();
      const url  = window.URL.createObjectURL(new Blob([res.data]));
      const a    = document.createElement('a');
      a.href     = url;
      a.download = `madr_contacts_${new Date().toISOString().slice(0,10)}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch { alert('Excel export requires the backend to be running.'); }
  };

  if (!authed) {
    return (
      <div className="admin-login">
        <div className="login-box">
          <div className="login-logo">
            <span className="logo-main">MADR</span>
            <span className="logo-sub">ADMIN PANEL</span>
          </div>
          <form onSubmit={handleLogin}>
            <div className="login-field">
              <label htmlFor="admin-pw">Password</label>
              <input
                id="admin-pw"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={e => { setPassword(e.target.value); setLoginError(''); }}
                required
                autoFocus
              />
            </div>
            {loginError && <p className="login-error">{loginError}</p>}
            <button type="submit">Login to Admin</button>
          </form>
          <p className="login-footer">MADR Fashion Brand · Secure Admin Access</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="logo-main" style={{ fontSize:22 }}>MADR</span>
          <span style={{ fontSize:8, letterSpacing:'0.3em', color:'var(--accent)', textTransform:'uppercase' }}>Admin</span>
        </div>
        <nav className="admin-nav">
          <button className={`admin-nav-btn ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
            <FiPackage size={18} /> Products
            <span className="nav-badge">{products.length}</span>
          </button>
          <button className={`admin-nav-btn ${tab === 'contacts' ? 'active' : ''}`} onClick={() => setTab('contacts')}>
            <FiUsers size={18} /> Contacts
            <span className="nav-badge">{contacts.length}</span>
          </button>
        </nav>
        <button className="admin-logout" onClick={() => { setAuthed(false); setPassword(''); }}>
          <FiLogOut size={16} /> Logout
        </button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {saveMsg && <div className="save-toast">{saveMsg}</div>}

        {tab === 'products' && (
          <div>
            <div className="admin-topbar">
              <div>
                <h1>Products</h1>
                <p>{products.length} T-shirts in catalogue</p>
              </div>
              <div className="topbar-actions">
                <button className="btn-refresh" onClick={loadProducts} title="Refresh"><FiRefreshCw size={15} /></button>
                <button className="btn-add" onClick={() => { setShowForm(true); setEditingId(null); setForm(DEFAULT_FORM); }}>
                  <FiPlus size={16} /> Add T-Shirt
                </button>
              </div>
            </div>

            {/* Product Form */}
            {showForm && (
              <div className="admin-form-wrap">
                <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                <form onSubmit={handleSubmit} className="admin-form">
                  <div className="form-2col">
                    <div className="admin-form-group">
                      <label>Product Name *</label>
                      <input name="name" value={form.name} onChange={handleFormChange} required placeholder="e.g. Classic White Essential" />
                    </div>
                    <div className="admin-form-group">
                      <label>Price (₹) *</label>
                      <input name="price" type="number" min="1" value={form.price} onChange={handleFormChange} required placeholder="e.g. 899" />
                    </div>
                  </div>
                  <div className="admin-form-group">
                    <label>Image URL *</label>
                    <input name="imageUrl" value={form.imageUrl} onChange={handleFormChange} required placeholder="https://images.unsplash.com/..." />
                    {form.imageUrl && (
                      <img src={form.imageUrl} alt="preview" className="img-preview" onError={e => e.target.style.display='none'} />
                    )}
                  </div>
                  <div className="form-2col">
                    <div className="admin-form-group">
                      <label>Color</label>
                      <input name="color" value={form.color} onChange={handleFormChange} placeholder="White, Black, Navy..." />
                    </div>
                    <div className="admin-form-group">
                      <label>Category</label>
                      <select name="category" onChange={handleFormChange} defaultValue="T-Shirt">
                        <option>T-Shirt</option><option>Polo</option><option>Oversized</option>
                      </select>
                    </div>
                  </div>
                  <div className="admin-form-group">
                    <label>Description</label>
                    <textarea name="description" value={form.description} onChange={handleFormChange} rows={3} placeholder="Product description..." />
                  </div>
                  <div className="form-checkboxes">
                    <label className="checkbox-label">
                      <input type="checkbox" name="isNewArrival" checked={form.isNewArrival} onChange={handleFormChange} />
                      New Arrival
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" name="isBestSeller" checked={form.isBestSeller} onChange={handleFormChange} />
                      Best Seller
                    </label>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn-save">{editingId ? 'Update Product' : 'Add Product'}</button>
                    <button type="button" className="btn-cancel" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            {/* Products Table */}
            {loading ? <div className="spinner" /> : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th><th>Name</th><th>Price</th><th>Color</th><th>Tags</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id}>
                        <td>
                          <img
                            src={p.imageUrl || p.image_url || ''}
                            alt={p.name}
                            className="table-img"
                            onError={e => e.target.src='https://via.placeholder.com/60x70/f0ede9/9a9490?text=T'}
                          />
                        </td>
                        <td className="product-name-cell">{p.name}</td>
                        <td>₹{parseFloat(p.price).toLocaleString('en-IN')}</td>
                        <td>{p.color || '—'}</td>
                        <td>
                          <div className="tag-wrap">
                            {(p.isNewArrival || p.is_new_arrival)  && <span className="tag tag-new">New</span>}
                            {(p.isBestSeller || p.is_best_seller)  && <span className="tag tag-best">Best</span>}
                          </div>
                        </td>
                        <td>
                          <div className="action-btns">
                            <button className="action-btn edit-btn"   onClick={() => handleEdit(p)}    title="Edit"><FiEdit2  size={14} /></button>
                            <button className="action-btn delete-btn" onClick={() => handleDelete(p.id)} title="Delete"><FiTrash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'contacts' && (
          <div>
            <div className="admin-topbar">
              <div>
                <h1>Contact Submissions</h1>
                <p>{contacts.length} total enquiries received</p>
              </div>
              <div className="topbar-actions">
                <button className="btn-refresh" onClick={loadContacts} title="Refresh"><FiRefreshCw size={15} /></button>
                <button className="btn-export" onClick={handleExportExcel}>
                  <FiDownload size={16} /> Export Excel
                </button>
              </div>
            </div>

            {loading ? <div className="spinner" /> : contacts.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: 48 }}>📬</div>
                <h3>No submissions yet</h3>
                <p>Contact form submissions will appear here once the backend is running and customers submit enquiries.</p>
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th><th>Name</th><th>Email</th><th>WhatsApp</th><th>Message</th><th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((c, i) => (
                      <tr key={c.id}>
                        <td>{i + 1}</td>
                        <td><strong>{c.name}</strong></td>
                        <td>{c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : '—'}</td>
                        <td>
                          {c.whatsapp
                            ? <a href={`https://wa.me/${c.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="wa-link">
                                {c.whatsapp}
                              </a>
                            : '—'}
                        </td>
                        <td className="msg-cell">{c.message}</td>
                        <td>{c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
