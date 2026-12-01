import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, PackageSearch } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  sort: 'newest',
  minPrice: '',
  maxPrice: '',
  inStock: false,
};

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || 'All',
    search: searchParams.get('search') || '',
  }));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCategory = searchParams.get('category') || 'All';
    const paramSearch = searchParams.get('search') || '';
    setFilters((prev) => {
      if (prev.category === paramCategory && prev.search === paramSearch) return prev;
      return { ...prev, category: paramCategory, search: paramSearch };
    });
  }, [searchParams]);

  const debouncedSearch = useDebounce(filters.search, 250);

  const apiFilters = {
    search: debouncedSearch,
    category: filters.category,
    sort: filters.sort,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    inStock: filters.inStock ? 'true' : '',
  };

  const { products, loading, error, refetch } = useProducts(apiFilters);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    if (field === 'category' || field === 'search') {
      const next = new URLSearchParams(searchParams);
      if (value && value !== 'All') {
        next.set(field, value);
      } else {
        next.delete(field);
      }
      setSearchParams(next, { replace: true });
    }
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="container section-pad">
      <div className="catalog-header">
        <div>
          <span className="section-eyebrow">ShopSphere Collection</span>
          <h1 className="page-title">Product Catalog</h1>
        </div>
        <button
          type="button"
          className="btn btn-outline mobile-filter-btn"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>{mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}</span>
        </button>
      </div>

      <div className="catalog-layout">
        <div className={`catalog-sidebar-wrap ${mobileFiltersOpen ? 'is-open' : ''}`}>
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            resultCount={products.length}
          />
        </div>

        <section className="catalog-results" aria-label="Product listing">
          {loading && <LoadingSpinner label="Fetching products..." />}

          {!loading && error && (
            <div className="empty-state-card">
              <h2>Unable to load catalog</h2>
              <p>{error}</p>
              <button type="button" className="btn btn-primary" onClick={refetch}>
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="empty-state-card">
              <PackageSearch size={40} className="empty-icon" aria-hidden="true" />
              <h2>No matching products found</h2>
              <p>Try broadening your search keywords, price range, or category selection.</p>
              <button type="button" className="btn btn-primary" onClick={handleClearFilters}>
                Clear All Filters
              </button>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
