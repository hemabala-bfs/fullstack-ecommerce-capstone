import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { CATEGORIES } from '../utils/formatters';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-logo brand-logo--footer">
            <span className="brand-logo__mark" aria-hidden="true">
              <Compass size={20} />
            </span>
            <span className="brand-logo__text">
              Shop<span>Sphere</span>
            </span>
          </Link>
          <p className="footer-brand__desc">
            A modern full-stack e-commerce platform delivering curated electronics, fashion,
            accessories, home essentials, and clean beauty.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">Shop Categories</h3>
          <ul className="footer-links">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link to={`/products?category=${encodeURIComponent(category)}`}>{category}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Storefront</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">All Products</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
            <li>
              <Link to="/wishlist">Saved Wishlist</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Operations</h3>
          <ul className="footer-links">
            <li>
              <Link to="/checkout">Checkout Demo</Link>
            </li>
            <li>
              <Link to="/admin">Admin Dashboard</Link>
            </li>
          </ul>
          <p className="footer-note">
            Demo Capstone Application — No real payment credentials are processed.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>&copy; {year} ShopSphere Commerce. All rights reserved.</p>
          <p>Built with React, Vite, Express &amp; MongoDB Atlas</p>
        </div>
      </div>
    </footer>
  );
}
