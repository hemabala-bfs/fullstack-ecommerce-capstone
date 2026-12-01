import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';
import ProductImage from './ProductImage';
import RatingStars from './RatingStars';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const saved = isInWishlist(product._id);
  const inStock = Number(product.stock) > 0;

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product, 1);
    showToast(`Added "${product.name}" to your cart.`, 'success');
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product);
    showToast(
      added
        ? `Saved "${product.name}" to wishlist.`
        : `Removed "${product.name}" from wishlist.`,
      'info'
    );
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/products/${product._id}`} className="product-card__image-link">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="product-card__image"
          />
        </Link>
        <span className="product-card__category-pill">{product.category}</span>
        <button
          type="button"
          className={`product-card__wishlist-btn ${saved ? 'is-active' : ''}`}
          onClick={handleToggleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          title={saved ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta-row">
          <RatingStars rating={product.rating} />
          <span className={`stock-badge ${inStock ? 'stock-badge--in' : 'stock-badge--out'}`}>
            {inStock ? `In Stock (${product.stock})` : 'Out of Stock'}
          </span>
        </div>

        <h3 className="product-card__title">
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatCurrency(product.price)}</span>
          {product.featured && <span className="featured-tag">Featured</span>}
        </div>

        <div className="product-card__actions">
          <Link to={`/products/${product._id}`} className="btn btn-outline btn-sm">
            <Eye size={15} aria-hidden="true" />
            <span>View Details</span>
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={!inStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={15} aria-hidden="true" />
            <span>{inStock ? 'Add to Cart' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
