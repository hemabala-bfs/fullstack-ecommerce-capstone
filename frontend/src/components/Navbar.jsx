import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Heart, ShieldCheck, Menu, X, Compass } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-logo__mark" aria-hidden="true">
            <Compass size={20} />
          </span>
          <span className="brand-logo__text">
            Shop<span>Sphere</span>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            onClick={closeMenu}
          >
            Catalog
          </NavLink>
          <NavLink
            to="/wishlist"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            onClick={closeMenu}
          >
            Wishlist
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-link nav-link--admin ${isActive ? 'is-active' : ''}`}
            onClick={closeMenu}
          >
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Admin</span>
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <Link to="/wishlist" className="icon-badge-btn" aria-label={`Wishlist (${wishlistCount})`}>
            <Heart size={19} />
            {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="icon-badge-btn" aria-label={`Shopping cart (${itemCount})`}>
            <ShoppingBag size={19} />
            {itemCount > 0 && <span className="badge-count">{itemCount}</span>}
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
