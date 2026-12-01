import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Minus, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';
import ProductImage from '../components/ProductImage';
import RatingStars from '../components/RatingStars';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setQuantity(1);

    fetchProductById(id)
      .then((res) => {
        if (active) setProduct(res.data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Product not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container section-pad">
        <LoadingSpinner label="Loading product details..." fullPage />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container section-pad">
        <div className="empty-state-card">
          <h1>Product Unavailable</h1>
          <p>{error || 'We could not find the product you requested.'}</p>
          <Link to="/products" className="btn btn-primary">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const inStock = Number(product.stock) > 0;
  const saved = isInWishlist(product._id);

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product, quantity);
    showToast(`Added ${quantity} x "${product.name}" to cart.`, 'success');
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product);
    showToast(
      added ? `Saved "${product.name}" to wishlist.` : `Removed "${product.name}" from wishlist.`,
      'info'
    );
  };

  return (
    <div className="container section-pad">
      <div className="breadcrumb-row">
        <Link to="/products" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      <div className="product-detail-layout">
        <div className="product-detail-media">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="product-detail-media__img"
            eager
          />
        </div>

        <div className="product-detail-info">
          <div className="product-detail-badges">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="detail-category-badge"
            >
              {product.category}
            </Link>
            {product.featured && <span className="featured-tag">Featured Selection</span>}
          </div>

          <h1 className="product-detail-title">{product.name}</h1>

          <div className="product-detail-rating-row">
            <RatingStars rating={product.rating} />
            <span className={`detail-stock ${inStock ? 'is-in' : 'is-out'}`}>
              {inStock ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>In Stock ({product.stock} available)</span>
                </>
              ) : (
                <>
                  <XCircle size={16} aria-hidden="true" />
                  <span>Currently Out of Stock</span>
                </>
              )}
            </span>
          </div>

          <p className="product-detail-price">{formatCurrency(product.price)}</p>

          <p className="product-detail-desc">{product.description}</p>

          <div className="product-detail-controls">
            <div className="qty-selector" aria-label="Quantity selector">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={!inStock || quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="qty-value" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={!inStock || quantity >= product.stock}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} aria-hidden="true" />
              <span>{inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>

            <button
              type="button"
              className={`btn btn-outline btn-lg ${saved ? 'btn-wishlist-active' : ''}`}
              onClick={handleToggleWishlist}
            >
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{saved ? 'Saved' : 'Add to Wishlist'}</span>
            </button>
          </div>

          <div className="product-detail-specs">
            <div>
              <span>Category</span>
              <strong>{product.category}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong>Free over $150</strong>
            </div>
            <div>
              <span>Availability</span>
              <strong>{inStock ? 'Ready to Ship' : 'Restocking Soon'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
