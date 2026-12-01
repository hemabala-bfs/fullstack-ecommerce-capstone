export const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Accessories',
  'Home & Living',
  'Beauty',
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export function formatCurrency(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

export function calculateCartTotals(items = []) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );
  const roundedSubtotal = Math.round(subtotal * 100) / 100;
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const shipping = roundedSubtotal === 0 ? 0 : roundedSubtotal >= 150 ? 0 : 9.99;
  const tax = Math.round(roundedSubtotal * 0.08 * 100) / 100;
  const total = Math.round((roundedSubtotal + shipping + tax) * 100) / 100;

  return {
    subtotal: roundedSubtotal,
    shipping,
    tax,
    total,
    itemCount,
  };
}

export function validateCheckoutForm(values) {
  const errors = {};
  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.address || values.address.trim().length < 8) {
    errors.address = 'Please enter a complete delivery address.';
  }
  if (!values.phone || !/^[+]?[\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  return errors;
}
