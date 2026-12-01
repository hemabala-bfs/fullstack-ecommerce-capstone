import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Shirt,
  Watch,
  Lamp,
  Sparkles,
  Truck,
  ShieldCheck,
  RefreshCw,
  Mail,
} from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORY_CARDS = [
  {
    name: 'Electronics',
    subtitle: 'Audio, wearables & smart gear',
    icon: Cpu,
  },
  {
    name: 'Fashion',
    subtitle: 'Tailored outerwear & footwear',
    icon: Shirt,
  },
  {
    name: 'Accessories',
    subtitle: 'Leather goods, optics & watches',
    icon: Watch,
  },
  {
    name: 'Home & Living',
    subtitle: 'Lighting, ceramics & textiles',
    icon: Lamp,
  },
  {
    name: 'Beauty',
    subtitle: 'Botanical skincare & fragrance',
    icon: Sparkles,
  },
];

export default function HomePage() {
  const { products: featuredProducts, loading, error, refetch } = useProducts({
    featured: 'true',
  });
  const { showToast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Subscribed to ShopSphere updates!', 'success');
  };

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">New Season Collection</span>
            <h1 className="hero-title">
              Thoughtfully Designed Essentials for Modern Living
            </h1>
            <p className="hero-subtitle">
              Discover precision audio, tailored apparel, architectural home pieces, and clean
              skincare — curated in one seamless full-stack storefront.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                <span>Shop Now</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#featured" className="btn btn-hero-outline btn-lg">
                Explore Featured
              </a>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>15+</strong>
                <span>Curated Products</span>
              </div>
              <div>
                <strong>5</strong>
                <span>Core Categories</span>
              </div>
              <div>
                <strong>Free</strong>
                <span>Shipping over $150</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-showcase-card">
              <div className="hero-showcase-card__badge">Editor&apos;s Pick</div>
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
                alt=""
                className="hero-showcase-card__img"
                loading="eager"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = '/images/fallback-product.svg';
                }}
              />
              <div className="hero-showcase-card__info">
                <span>Electronics</span>
                <strong>AeroPulse Studio Collection</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="container section-pad">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Browse by Department</span>
            <h2 className="section-title">Popular Categories</h2>
          </div>
          <Link to="/products" className="section-link">
            View Full Catalog <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="categories-grid">
          {CATEGORY_CARDS.map(({ name, subtitle, icon: Icon }) => (
            <Link
              key={name}
              to={`/products?category=${encodeURIComponent(name)}`}
              className="category-card"
            >
              <div className="category-card__icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="category-card__title">{name}</h3>
              <p className="category-card__subtitle">{subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="container section-pad">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Handpicked Highlights</span>
            <h2 className="section-title">Featured Products</h2>
          </div>
          <Link to="/products" className="section-link">
            Shop All Products <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {loading && <LoadingSpinner label="Loading featured products..." />}

        {!loading && error && (
          <div className="empty-state-card">
            <h3>Could not load featured products</h3>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="products-grid">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promotional Section */}
      <section className="promo-band">
        <div className="container promo-grid">
          <div className="promo-copy">
            <span className="promo-eyebrow">ShopSphere Standard</span>
            <h2>Built for Quality, Backed by Transparent Service</h2>
            <p>
              Enjoy complimentary express shipping on orders over $150, curated authentic
              inventory, and effortless cart &amp; wishlist syncing across your browser session.
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              Browse the Collection
            </Link>
          </div>

          <div className="promo-pillars">
            <div className="promo-pillar">
              <Truck size={22} aria-hidden="true" />
              <div>
                <h3>Complimentary Shipping</h3>
                <p>Free tracked delivery on every order above $150.</p>
              </div>
            </div>
            <div className="promo-pillar">
              <ShieldCheck size={22} aria-hidden="true" />
              <div>
                <h3>Verified Catalog</h3>
                <p>Backed by live RESTful APIs and MongoDB Atlas integration.</p>
              </div>
            </div>
            <div className="promo-pillar">
              <RefreshCw size={22} aria-hidden="true" />
              <div>
                <h3>30-Day Returns</h3>
                <p>Flexible exchanges and stress-free customer support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container section-pad">
        <div className="newsletter-card">
          <div className="newsletter-card__copy">
            <div className="newsletter-card__icon">
              <Mail size={22} aria-hidden="true" />
            </div>
            <div>
              <h2>Stay Ahead of New Drops</h2>
              <p>
                Join our product dispatch for seasonal launches and restock alerts. (UI demo — no
                external emails sent.)
              </p>
            </div>
          </div>

          {subscribed ? (
            <div className="newsletter-success" role="status">
              Thanks for subscribing! You&apos;re on the demo dispatch list.
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
