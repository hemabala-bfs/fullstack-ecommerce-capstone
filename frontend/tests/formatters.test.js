import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCurrency,
  calculateCartTotals,
  validateCheckoutForm,
} from '../src/utils/formatters.js';

describe('ShopSphere Frontend Utilities', () => {
  it('formatCurrency formats numbers in USD', () => {
    assert.equal(formatCurrency(199.5), '$199.50');
    assert.equal(formatCurrency(0), '$0.00');
    assert.equal(formatCurrency('invalid'), '$0.00');
  });

  it('calculateCartTotals computes subtotal, free shipping threshold, tax, and total', () => {
    const empty = calculateCartTotals([]);
    assert.deepEqual(empty, {
      subtotal: 0,
      shipping: 0,
      tax: 0,
      total: 0,
      itemCount: 0,
    });

    const underThreshold = calculateCartTotals([{ price: 50, quantity: 2 }]);
    assert.equal(underThreshold.subtotal, 100);
    assert.equal(underThreshold.shipping, 9.99);
    assert.equal(underThreshold.tax, 8);
    assert.equal(underThreshold.total, 117.99);
    assert.equal(underThreshold.itemCount, 2);

    const freeShipping = calculateCartTotals([{ price: 100, quantity: 2 }]);
    assert.equal(freeShipping.subtotal, 200);
    assert.equal(freeShipping.shipping, 0);
    assert.equal(freeShipping.tax, 16);
    assert.equal(freeShipping.total, 216);
  });

  it('validateCheckoutForm catches invalid inputs and passes valid customer data', () => {
    const invalid = validateCheckoutForm({
      name: 'A',
      email: 'not-an-email',
      address: 'Short',
      phone: '12',
    });
    assert.ok(invalid.name);
    assert.ok(invalid.email);
    assert.ok(invalid.address);
    assert.ok(invalid.phone);

    const valid = validateCheckoutForm({
      name: 'Alex Mercer',
      email: 'alex@example.com',
      address: '742 Evergreen Terrace, Austin, TX',
      phone: '+1 555 234 5678',
    });
    assert.deepEqual(valid, {});
  });
});
