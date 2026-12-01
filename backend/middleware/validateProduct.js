import { PRODUCT_CATEGORIES } from '../data/sampleProducts.js';

function isValidImageReference(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateProductPayload(mode = 'create') {
  return (req, res, next) => {
    const body = req.body || {};
    const errors = [];
    const isCreate = mode === 'create';

    if (isCreate || body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 120) {
        errors.push('name must be between 2 and 120 characters');
      }
    }

    if (isCreate || body.description !== undefined) {
      if (
        typeof body.description !== 'string' ||
        body.description.trim().length < 10 ||
        body.description.trim().length > 2000
      ) {
        errors.push('description must be between 10 and 2000 characters');
      }
    }

    if (isCreate || body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price <= 0) {
        errors.push('price must be a positive number');
      }
    }

    if (isCreate || body.category !== undefined) {
      if (!PRODUCT_CATEGORIES.includes(body.category)) {
        errors.push(`category must be one of: ${PRODUCT_CATEGORIES.join(', ')}`);
      }
    }

    if (isCreate || body.image !== undefined) {
      if (!isValidImageReference(body.image)) {
        errors.push('image must be a valid http(s) URL or relative asset path');
      }
    }

    if (body.rating !== undefined) {
      const rating = Number(body.rating);
      if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
        errors.push('rating must be a number between 0 and 5');
      }
    }

    if (isCreate || body.stock !== undefined) {
      const stock = Number(body.stock);
      if (!Number.isInteger(stock) || stock < 0) {
        errors.push('stock must be a non-negative integer');
      }
    }

    if (body.featured !== undefined && typeof body.featured !== 'boolean') {
      errors.push('featured must be a boolean');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    next();
  };
}
