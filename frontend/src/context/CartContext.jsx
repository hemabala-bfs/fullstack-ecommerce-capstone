import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { calculateCartTotals } from '../utils/formatters';

const CART_STORAGE_KEY = 'shopsphere_cart';
const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || !product._id || product.stock <= 0) return;
    const safeQty = Math.max(1, Number(quantity) || 1);

    setItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + safeQty);
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: nextQty, stock: product.stock } : item
        );
      }
      return [
        ...prev,
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          stock: product.stock,
          quantity: Math.min(product.stock, safeQty),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId, nextQuantity) => {
    setItems((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((item) => item._id !== productId);
      }
      return prev.map((item) => {
        if (item._id !== productId) return item;
        const maxAllowed = item.stock > 0 ? item.stock : 99;
        return { ...item, quantity: Math.min(maxAllowed, nextQuantity) };
      });
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item._id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      ...totals,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totals, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
