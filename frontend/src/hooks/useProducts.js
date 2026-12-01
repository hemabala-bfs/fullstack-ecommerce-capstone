import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';

export function useProducts(filters = {}) {
  const [products, setProducts] = useState([]);
  const [source, setSource] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filterKey = JSON.stringify(filters);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const parsed = JSON.parse(filterKey);
      const res = await fetchProducts(parsed);
      setProducts(Array.isArray(res.data) ? res.data : []);
      setSource(res.source || '');
    } catch (err) {
      setError(err.message || 'Unable to load products');
    } finally {
      setLoading(false);
    }
  }, [filterKey]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return { products, source, loading, error, refetch: loadProducts };
}
