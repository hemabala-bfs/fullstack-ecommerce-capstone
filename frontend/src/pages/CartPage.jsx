import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';
import ProductImage from '../components/ProductImage';

export default function CartPage() {
  const {
    items,
    subtotal,
    shipping,
    tax,
    total,
    itemCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <div className="container section-pad">
        <div className="empty-state-card">
          <ShoppingBag size={44} className="empty-icon" aria-hidden="true" />
          <h1>Your shopping cart is empty</h1>
          <p>Explore our catalog and add items you love to get started.</p>
          <Link to="/products" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-pad">
      <div className="catalog-header">
        <div>
          <span className="section-eyebrow">Review Your Bag</span>
          <h1 className="page-title">Shopping Cart ({itemCount})</h1>
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            clearCart();
            showToast('Cleared all items from cart.', 'info');
          }}
        >
          <Trash2 size={16} aria-hidden="true" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {items.map((item) => (
            <article key={item._id} className="cart-item-card">
              <Link to={`/products/${item._id}`} className="cart-item-card__media">
                <ProductImage src={item.image} alt={item.name} className="cart-item-card__img" />
              </Link>

              <div className="cart-item-card__details">
                <span className="cart-item-card__cat">{item.category}</span>
                <h2 className="cart-item-card__title">
                  <Link to={`/products/${item._id}`}>{item.name}</Link>
                </h2>
                <p className="cart-item-card__unit">{formatCurrency(item.price)} each</p>
              </div>

              <div className="cart-item-card__actions">
                <div className="qty-selector qty-selector--sm">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    disabled={item.stock > 0 && item.quantity >= item.stock}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <strong className="cart-item-card__subtotal">
                  {formatCurrency(item.price * item.quantity)}
                </strong>

                <button
                  type="button"
                  className="icon-danger-btn"
                  onClick={() => {
                    removeFromCart(item._id);
                    showToast(`Removed "${item.name}" from cart.`, 'info');
                  }}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="summary-card" aria-label="Order summary">
          <h2 className="summary-card__title">Order Summary</h2>
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          {subtotal < 150 && (
            <p className="summary-note">
              Add {formatCurrency(150 - subtotal)} more for complimentary express shipping.
            </p>
          )}

          <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
            <span>Proceed to Checkout</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
