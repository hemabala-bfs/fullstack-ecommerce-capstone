import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Database,
  LogOut,
  X,
  Check,
} from 'lucide-react';
import {
  createProduct,
  deleteProduct,
  fetchHealth,
  fetchProducts,
  updateProduct,
  verifyAdminPasscode,
} from '../services/api';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, formatCurrency } from '../utils/formatters';
import ProductImage from '../components/ProductImage';
import LoadingSpinner from '../components/LoadingSpinner';

const ADMIN_SESSION_KEY = 'shopsphere_demo_admin_passcode';

const INITIAL_FORM = {
  name: '',
  description: '',
  price: '',
  category: CATEGORIES[0],
  image: '',
  rating: '4.5',
  stock: '10',
  featured: false,
};

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [passcode, setPasscode] = useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) || ''
  );
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authenticated, setAuthenticated] = useState(
    () => Boolean(sessionStorage.getItem(ADMIN_SESSION_KEY))
  );
  const [authLoading, setAuthLoading] = useState(false);

  const [products, setProducts] = useState([]);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [productsRes, healthRes] = await Promise.all([
        fetchProducts({ sort: 'newest' }),
        fetchHealth().catch(() => null),
      ]);
      setProducts(Array.isArray(productsRes.data) ? productsRes.data : []);
      setHealth(healthRes);
    } catch (err) {
      showToast(err.message || 'Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!passcodeInput.trim()) {
      showToast('Enter the demo admin passcode.', 'error');
      return;
    }

    setAuthLoading(true);
    try {
      await verifyAdminPasscode(passcodeInput.trim());
      sessionStorage.setItem(ADMIN_SESSION_KEY, passcodeInput.trim());
      setPasscode(passcodeInput.trim());
      setAuthenticated(true);
      setPasscodeInput('');
      showToast('Demo admin access unlocked.', 'success');
    } catch (err) {
      showToast(err.message || 'Invalid passcode.', 'error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setPasscode('');
    setAuthenticated(false);
    setFormOpen(false);
    showToast('Signed out of Demo Admin.', 'info');
  };

  const openCreateForm = () => {
    setEditingId(null);
    setFormState(INITIAL_FORM);
    setFormOpen(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);
    setFormState({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      image: product.image,
      rating: String(product.rating ?? 4.5),
      stock: String(product.stock ?? 0),
      featured: Boolean(product.featured),
    });
    setFormOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: formState.name.trim(),
      description: formState.description.trim(),
      price: Number(formState.price),
      category: formState.category,
      image: formState.image.trim(),
      rating: Number(formState.rating),
      stock: Number.parseInt(formState.stock, 10),
      featured: Boolean(formState.featured),
    };

    try {
      if (editingId) {
        const res = await updateProduct(editingId, payload, passcode);
        setProducts((prev) => prev.map((p) => (p._id === editingId ? res.data : p)));
        showToast(`Updated "${res.data.name}".`, 'success');
      } else {
        const res = await createProduct(payload, passcode);
        setProducts((prev) => [res.data, ...prev]);
        showToast(`Created "${res.data.name}".`, 'success');
      }
      setFormOpen(false);
      setEditingId(null);
      setFormState(INITIAL_FORM);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
      }
      showToast(err.message || 'Unable to save product.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStockDelta = async (product, delta) => {
    const nextStock = Math.max(0, Number(product.stock || 0) + delta);
    try {
      const res = await updateProduct(product._id, { stock: nextStock }, passcode);
      setProducts((prev) => prev.map((p) => (p._id === product._id ? res.data : p)));
      showToast(`Updated stock for "${product.name}" to ${nextStock}.`, 'success');
    } catch (err) {
      if (err.status === 401) handleLogout();
      showToast(err.message || 'Stock update failed.', 'error');
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(`Delete "${product.name}" from the catalog?`);
    if (!confirmed) return;

    try {
      await deleteProduct(product._id, passcode);
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
      showToast(`Deleted "${product.name}".`, 'info');
    } catch (err) {
      if (err.status === 401) handleLogout();
      showToast(err.message || 'Delete failed.', 'error');
    }
  };

  const dbMode = health?.database?.mode;
  const inStockCount = products.filter((p) => p.stock > 0).length;
  const outOfStockCount = products.length - inStockCount;
  const featuredCount = products.filter((p) => p.featured).length;

  if (!authenticated) {
    return (
      <div className="container section-pad">
        <div className="admin-auth-card">
          <div className="admin-auth-card__icon">
            <ShieldCheck size={28} aria-hidden="true" />
          </div>
          <span className="section-eyebrow">Demo Admin Environment</span>
          <h1>ShopSphere Inventory Admin</h1>
          <p>
            This is a clearly scoped <strong>demo admin environment</strong> protecting CRUD routes
            via backend passcode verification. No database credentials are exposed on the client.
          </p>

          <form onSubmit={handleLogin} className="admin-auth-form">
            <label htmlFor="admin-passcode" className="form-label">
              Admin Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              className="form-input"
              placeholder="Enter demo admin passcode"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
            />
            <p className="admin-passcode-hint">
              Default local demo passcode: <code>shopsphere-demo-2026</code>
            </p>
            <button type="submit" className="btn btn-primary btn-block" disabled={authLoading}>
              {authLoading ? 'Verifying...' : 'Unlock Admin Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-pad">
      <div className="catalog-header">
        <div>
          <span className="section-eyebrow">Demo Admin Environment</span>
          <h1 className="page-title">Product Management</h1>
        </div>

        <div className="admin-header-actions">
          <button type="button" className="btn btn-primary" onClick={openCreateForm}>
            <Plus size={16} aria-hidden="true" />
            <span>Add Product</span>
          </button>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            <LogOut size={16} aria-hidden="true" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {dbMode && (
        <div className={`db-status-banner ${dbMode === 'mongodb' ? 'is-mongo' : 'is-demo'}`}>
          <Database size={16} aria-hidden="true" />
          <span>
            {dbMode === 'mongodb'
              ? `Connected to MongoDB Atlas (${health.database.database}) — Changes persist.`
              : 'Running in Local Demo Fallback Mode — Configure MONGODB_URI on the backend for persistent storage.'}
          </span>
        </div>
      )}

      <div className="admin-stats-grid">
        <div className="stat-card">
          <span>Total Products</span>
          <strong>{products.length}</strong>
        </div>
        <div className="stat-card">
          <span>In Stock</span>
          <strong>{inStockCount}</strong>
        </div>
        <div className="stat-card">
          <span>Out of Stock</span>
          <strong>{outOfStockCount}</strong>
        </div>
        <div className="stat-card">
          <span>Featured</span>
          <strong>{featuredCount}</strong>
        </div>
      </div>

      {formOpen && (
        <section className="admin-form-card" aria-label={editingId ? 'Edit product' : 'New product'}>
          <div className="admin-form-card__header">
            <h2>{editingId ? 'Edit Product' : 'Create New Product'}</h2>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setFormOpen(false)}
              aria-label="Close form"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSaveProduct} className="admin-product-form">
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="prod-name" className="form-label">
                  Product Name
                </label>
                <input
                  id="prod-name"
                  type="text"
                  className="form-input"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="prod-category" className="form-label">
                  Category
                </label>
                <select
                  id="prod-category"
                  className="form-select"
                  value={formState.category}
                  onChange={(e) => setFormState((s) => ({ ...s, category: e.target.value }))}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="prod-desc" className="form-label">
                Description
              </label>
              <textarea
                id="prod-desc"
                rows={3}
                className="form-textarea"
                required
                value={formState.description}
                onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
              />
            </div>

            <div className="form-row-3">
              <div className="form-field">
                <label htmlFor="prod-price" className="form-label">
                  Price ($)
                </label>
                <input
                  id="prod-price"
                  type="number"
                  step="0.01"
                  min="0.01"
                  className="form-input"
                  required
                  value={formState.price}
                  onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="prod-stock" className="form-label">
                  Stock Quantity
                </label>
                <input
                  id="prod-stock"
                  type="number"
                  min="0"
                  step="1"
                  className="form-input"
                  required
                  value={formState.stock}
                  onChange={(e) => setFormState((s) => ({ ...s, stock: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="prod-rating" className="form-label">
                  Rating (0 - 5)
                </label>
                <input
                  id="prod-rating"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  className="form-input"
                  value={formState.rating}
                  onChange={(e) => setFormState((s) => ({ ...s, rating: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="prod-image" className="form-label">
                  Image URL or Asset Path
                </label>
                <input
                  id="prod-image"
                  type="text"
                  className="form-input"
                  placeholder="https://... or /images/fallback-product.svg"
                  required
                  value={formState.image}
                  onChange={(e) => setFormState((s) => ({ ...s, image: e.target.value }))}
                />
              </div>

              <div className="form-field form-field--checkbox">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) => setFormState((s) => ({ ...s, featured: e.target.checked }))}
                  />
                  <span>Feature this product on the Homepage</span>
                </label>
              </div>
            </div>

            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Check size={16} aria-hidden="true" />
                <span>{saving ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}</span>
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {loading ? (
        <LoadingSpinner label="Loading inventory..." />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="admin-product-cell">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        className="admin-thumb"
                      />
                      <div>
                        <strong>{product.name}</strong>
                        <span className="admin-id-sub">{product._id}</span>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>{Number(product.rating).toFixed(1)}</td>
                  <td>
                    <div className="stock-control-inline">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => handleQuickStockDelta(product, -1)}
                        disabled={product.stock <= 0}
                        aria-label={`Decrease stock for ${product.name}`}
                      >
                        -
                      </button>
                      <span
                        className={`stock-badge ${
                          product.stock > 0 ? 'stock-badge--in' : 'stock-badge--out'
                        }`}
                      >
                        {product.stock}
                      </span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => handleQuickStockDelta(product, 1)}
                        aria-label={`Increase stock for ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>{product.featured ? 'Yes' : 'No'}</td>
                  <td>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openEditForm(product)}
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        onClick={() => handleDelete(product)}
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
