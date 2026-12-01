import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const LAST_ORDER_KEY = 'shopsphere_last_order';

function getStoredOrder() {
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order || getStoredOrder();

  if (!order) {
    return (
      <div className="container section-pad">
        <div className="empty-state-card">
          <CheckCircle2 size={44} className="success-icon" aria-hidden="true" />
          <h1>Order Confirmed</h1>
          <p>Your simulated demo order has been recorded.</p>
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-pad">
      <div className="order-success-card">
        <div className="order-success-card__header">
          <CheckCircle2 size={48} className="success-icon" aria-hidden="true" />
          <span className="section-eyebrow">Simulated Order Confirmed</span>
          <h1>Thank you, {order.customer.name}!</h1>
          <p>
            Confirmation <strong>#{order.orderNumber}</strong> has been generated for your demo
            order. No real payment was charged.
          </p>
        </div>

        <div className="order-success-grid">
          <div className="order-info-box">
            <h2>Delivery Details</h2>
            <p>
              <strong>Recipient:</strong> {order.customer.name}
            </p>
            <p>
              <strong>Email:</strong> {order.customer.email}
            </p>
            <p>
              <strong>Phone:</strong> {order.customer.phone}
            </p>
            <p>
              <strong>Address:</strong> {order.customer.address}
            </p>
          </div>

          <div className="order-info-box">
            <h2>Order Breakdown</h2>
            <ul className="checkout-items-preview">
              {order.items.map((item) => (
                <li key={item._id} className="checkout-preview-row">
                  <span>
                    {item.name} &times; {item.quantity}
                  </span>
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <div className="summary-row summary-row--total">
              <span>Total Amount</span>
              <span>{formatCurrency(order.totals.total)}</span>
            </div>
          </div>
        </div>

        <div className="order-success-actions">
          <Link to="/products" className="btn btn-primary btn-lg">
            <span>Continue Shopping</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn-outline btn-lg">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
