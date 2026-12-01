import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const WISHLIST_STORAGE_KEY = 'shopsphere_wishlist';
const WishlistContext = createContext(null);

function loadStoredWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(loadStoredWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const isInWishlist = useCallback(
    (productId) => items.some((item) => item._id === productId),
    [items]
  );

  const addToWishlist = useCallback((product) => {
    if (!product || !product._id) return;
    setItems((prev) => {
      if (prev.some((item) => item._id === product._id)) return prev;
      return [
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          stock: product.stock,
        },
        ...prev,
      ];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item._id !== productId));
  }, []);

  const toggleWishlist = useCallback((product) => {
    if (!product || !product._id) return false;
    let added = false;
    setItems((prev) => {
      const exists = prev.some((item) => item._id === product._id);
      if (exists) {
        added = false;
        return prev.filter((item) => item._id !== product._id);
      }
      added = true;
      return [
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
          stock: product.stock,
        },
        ...prev,
      ];
    });
    return added;
  }, []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
    }),
    [items, isInWishlist, addToWishlist, removeFromWishlist, toggleWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
