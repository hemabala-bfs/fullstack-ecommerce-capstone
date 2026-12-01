import { Search, RotateCcw } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '../utils/formatters';

export default function FilterSidebar({
  filters,
  onFilterChange,
  onClearFilters,
  resultCount,
}) {
  return (
    <aside className="filter-panel" aria-label="Product filters">
      <div className="filter-panel__header">
        <div>
          <h2 className="filter-panel__title">Filter Catalog</h2>
          <p className="filter-panel__count">
            {resultCount} {resultCount === 1 ? 'product' : 'products'} found
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onClearFilters}
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      <div className="filter-group">
        <label htmlFor="catalog-search" className="filter-label">
          Search Products
        </label>
        <div className="input-with-icon">
          <Search size={16} className="input-icon" aria-hidden="true" />
          <input
            id="catalog-search"
            type="search"
            className="form-input"
            placeholder="Search by name or keyword..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">Category</span>
        <div className="category-pills">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${filters.category === cat ? 'is-active' : ''}`}
              onClick={() => onFilterChange('category', cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="catalog-sort" className="filter-label">
          Sort By
        </label>
        <select
          id="catalog-sort"
          className="form-select"
          value={filters.sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <span className="filter-label">Price Range ($)</span>
        <div className="price-range-inputs">
          <input
            type="number"
            min="0"
            step="1"
            className="form-input"
            placeholder="Min"
            aria-label="Minimum price"
            value={filters.minPrice}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
          />
          <span className="price-range-sep">to</span>
          <input
            type="number"
            min="0"
            step="1"
            className="form-input"
            placeholder="Max"
            aria-label="Maximum price"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) => onFilterChange('inStock', e.target.checked)}
          />
          <span>In-stock items only</span>
        </label>
      </div>
    </aside>
  );
}
