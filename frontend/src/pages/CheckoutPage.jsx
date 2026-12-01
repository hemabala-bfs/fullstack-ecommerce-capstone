import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, validateCheckoutForm } from '../utils/formatters';

const LAST_ORDER_KEY = 'shopsphere_last_order';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, shipping, tax, total, itemCount, clearCart } = useCart();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container section-pad">
        <div className="empty-state-card">
          <ShoppingBag size={44} className="empty-icon" aria-hidden="true" />
          <h1>Your cart is empty</h1>
          <p>Add items to your cart before proceeding to checkout.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the highlighted fields.', 'error');
      return;
    }

    setSubmitting(true);
    const orderRecord = {
      orderNumber: `SS-${Date.now().toString().slice(-6)}`,
      placedAt: new Date().toISOString(),
      customer: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
      },
      items: items.map((item) => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totals: { subtotal, shipping, tax, total, itemCount },
    };

    try {
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(orderRecord));
    } catch {
      // Ignore storage error
    }

    clearCart();
    showToast('Order placed successfully!', 'success');
    navigate('/order-success', { state: { order: orderRecord }, replace: true });
  };

  return (
    <div className="container section-pad">
      <div className="breadcrumb-row">
        <Link to="/cart" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Cart</span>
        </Link>
      </div>

      <div className="catalog-header">
        <div>
          <span className="section-eyebrow">Simulated Checkout</span>
          <h1 className="page-title">Complete Your Order</h1>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form-card" onSubmit={handleSubmit} noValidate>
          <div className="demo-notice-banner">
            <Lock size={16} aria-hidden="true" />
            <span>
              <strong>Checkout Demonstration:</strong> No real payment credentials are collected or
              processed.
            </span>
          </div>

          <h2 className="form-section-title">Shipping &amp; Contact Information</h2>

          <div className="form-field">
            <label htmlFor="checkout-name" className="form-label">
              Customer Name
            </label>
            <input
              id="checkout-name"
              type="text"
              className={`form-input ${errors.name ? 'is-invalid' : ''}`}
              placeholder="Alex Mercer"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="checkout-email" className="form-label">
                Email Address
              </label>
              <input
                id="checkout-email"
                type="email"
                className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="alex@example.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="checkout-phone" className="form-label">
                Phone Number
              </label>
              <input
                id="checkout-phone"
                type="tel"
                className={`form-input ${errors.phone ? 'is-invalid' : ''}`}
                placeholder="+1 (555) 234-5678"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
              {errors.phone && <p className="field-error">{errors.phone}</p>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="checkout-address" className="form-label">
              Delivery Address
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              className={`form-textarea ${errors.address ? 'is-invalid' : ''}`}
              placeholder="742 Evergreen Terrace, Suite 4B, Austin, TX 78701"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
            />
            {errors.address && <p className="field-error">{errors.address}</p>}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={submitting}
          >
            {submitting ? 'Placing Order...' : `Place Order • ${formatCurrency(total)}`}
          </button>
        </form>

        <aside className="summary-card" aria-label="Order summary">
          <h2 className="summary-card__title">Order Summary ({itemCount})</h2>
          <ul className="checkout-items-preview">
            {items.map((item) => (
              <li key={item._id} className="checkout-preview-row">
                <div>
                  <strong>{item.name}</strong>
                  <span>Qty {item.quantity}</span>
                </div>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total Amount</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
