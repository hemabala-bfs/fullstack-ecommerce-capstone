import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';
import ProductImage from '../components/ProductImage';
import RatingStars from '../components/RatingStars';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <div className="container section-pad">
        <div className="empty-state-card">
          <Heart size={44} className="empty-icon" aria-hidden="true" />
          <h1>Your wishlist is empty</h1>
          <p>Save your favorite finds while browsing so you can revisit them anytime.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-pad">
      <div className="catalog-header">
        <div>
          <span className="section-eyebrow">Saved Favorites</span>
          <h1 className="page-title">Your Wishlist ({items.length})</h1>
        </div>
        <Link to="/products" className="btn btn-outline">
          Continue Shopping
        </Link>
      </div>

      <div className="products-grid">
        {items.map((item) => {
          const inStock = Number(item.stock) > 0;
          return (
            <article key={item._id} className="product-card">
              <div className="product-card__media">
                <Link to={`/products/${item._id}`} className="product-card__image-link">
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    className="product-card__image"
                  />
                </Link>
                <span className="product-card__category-pill">{item.category}</span>
              </div>

              <div className="product-card__body">
                <div className="product-card__meta-row">
                  <RatingStars rating={item.rating || 4.5} />
                  <span className={`stock-badge ${inStock ? 'stock-badge--in' : 'stock-badge--out'}`}>
                    {inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                <h2 className="product-card__title">
                  <Link to={`/products/${item._id}`}>{item.name}</Link>
                </h2>

                <div className="product-card__price-row">
                  <span className="product-card__price">{formatCurrency(item.price)}</span>
                </div>

                <div className="product-card__actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={!inStock}
                    onClick={() => {
                      addToCart(item, 1);
                      showToast(`Added "${item.name}" to cart.`, 'success');
                    }}
                  >
                    <ShoppingCart size={15} aria-hidden="true" />
                    <span>{inStock ? 'Add to Cart' : 'Sold Out'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      removeFromWishlist(item._id);
                      showToast(`Removed "${item.name}" from wishlist.`, 'info');
                    }}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
