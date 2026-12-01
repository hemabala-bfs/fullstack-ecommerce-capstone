import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { isMongoConnected } from '../config/db.js';
import { sampleProducts } from '../data/sampleProducts.js';

let demoStore = buildInitialDemoStore();
let demoCounter = sampleProducts.length + 1;

function buildInitialDemoStore() {
  const now = Date.now();
  return sampleProducts.map((item, index) => {
    const hexIndex = (index + 1).toString(16).padStart(4, '0');
    const timestamp = new Date(now - (sampleProducts.length - index) * 60000).toISOString();
    return {
      _id: `67000000000000000000${hexIndex}`,
      ...item,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  });
}

export function resetDemoStore() {
  demoStore = buildInitialDemoStore();
  demoCounter = sampleProducts.length + 1;
}

function buildProductPayload(body, isPartial = false) {
  const fields = {};
  if (!isPartial || body.name !== undefined) fields.name = String(body.name).trim();
  if (!isPartial || body.description !== undefined) fields.description = String(body.description).trim();
  if (!isPartial || body.price !== undefined) fields.price = Number(body.price);
  if (!isPartial || body.category !== undefined) fields.category = body.category;
  if (!isPartial || body.image !== undefined) fields.image = String(body.image).trim();
  if (!isPartial || body.rating !== undefined) {
    fields.rating = body.rating !== undefined ? Number(body.rating) : 4.5;
  }
  if (!isPartial || body.stock !== undefined) fields.stock = Number(body.stock);
  if (!isPartial || body.featured !== undefined) {
    fields.featured = body.featured !== undefined ? Boolean(body.featured) : false;
  }
  return fields;
}

function getSortComparator(sortKey) {
  switch (sortKey) {
    case 'price-asc':
      return (a, b) => a.price - b.price;
    case 'price-desc':
      return (a, b) => b.price - a.price;
    case 'rating-desc':
      return (a, b) => b.rating - a.rating;
    case 'name-asc':
      return (a, b) => a.name.localeCompare(b.name);
    case 'newest':
    default:
      return (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  }
}

function getMongoSort(sortKey) {
  switch (sortKey) {
    case 'price-asc':
      return { price: 1 };
    case 'price-desc':
      return { price: -1 };
    case 'rating-desc':
      return { rating: -1 };
    case 'name-asc':
      return { name: 1 };
    case 'newest':
    default:
      return { createdAt: -1 };
  }
}

function filterDemoProducts(query) {
  const { search, category, minPrice, maxPrice, inStock, featured, sort } = query;
  let items = [...demoStore];

  if (search && String(search).trim()) {
    const q = String(search).trim().toLowerCase();
    items = items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'All') {
    items = items.filter((p) => p.category === category);
  }

  if (minPrice !== undefined && minPrice !== '') {
    const min = Number(minPrice);
    if (Number.isFinite(min)) items = items.filter((p) => p.price >= min);
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    const max = Number(maxPrice);
    if (Number.isFinite(max)) items = items.filter((p) => p.price <= max);
  }

  if (inStock === 'true') {
    items = items.filter((p) => p.stock > 0);
  }

  if (featured === 'true') {
    items = items.filter((p) => p.featured === true);
  }

  items.sort(getSortComparator(sort));
  return items;
}

export async function getProducts(req, res, next) {
  try {
    if (!isMongoConnected()) {
      const products = filterDemoProducts(req.query);
      return res.status(200).json({
        success: true,
        source: 'demo',
        count: products.length,
        data: products,
      });
    }

    const { search, category, minPrice, maxPrice, inStock, featured, sort } = req.query;
    const filter = {};

    if (search && String(search).trim()) {
      const escaped = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { description: { $regex: escaped, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if ((minPrice !== undefined && minPrice !== '') || (maxPrice !== undefined && maxPrice !== '')) {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== '' && Number.isFinite(Number(minPrice))) {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined && maxPrice !== '' && Number.isFinite(Number(maxPrice))) {
        filter.price.$lte = Number(maxPrice);
      }
      if (Object.keys(filter.price).length === 0) delete filter.price;
    }

    if (inStock === 'true') {
      filter.stock = { $gt: 0 };
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    const products = await Product.find(filter).sort(getMongoSort(sort)).lean();

    return res.status(200).json({
      success: true,
      source: 'mongodb',
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;

    if (!isMongoConnected()) {
      const product = demoStore.find((item) => item._id === id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.status(200).json({ success: true, source: 'demo', data: product });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }

    const product = await Product.findById(id).lean();
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, source: 'mongodb', data: product });
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const payload = buildProductPayload(req.body, false);

    if (!isMongoConnected()) {
      const now = new Date().toISOString();
      const hexCounter = (demoCounter++).toString(16).padStart(4, '0');
      const created = {
        _id: `67000000000000000000${hexCounter}`,
        ...payload,
        createdAt: now,
        updatedAt: now,
      };
      demoStore.unshift(created);
      return res.status(201).json({ success: true, source: 'demo', data: created });
    }

    const created = await Product.create(payload);
    return res.status(201).json({ success: true, source: 'mongodb', data: created });
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    const updates = buildProductPayload(req.body, true);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least one valid field to update',
      });
    }

    if (!isMongoConnected()) {
      const index = demoStore.findIndex((item) => item._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      const updated = {
        ...demoStore[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      demoStore[index] = updated;
      return res.status(200).json({ success: true, source: 'demo', data: updated });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }

    const updated = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, source: 'mongodb', data: updated });
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;

    if (!isMongoConnected()) {
      const index = demoStore.findIndex((item) => item._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      const [removed] = demoStore.splice(index, 1);
      return res.status(200).json({
        success: true,
        source: 'demo',
        message: 'Product deleted successfully',
        data: removed,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }

    const removed = await Product.findByIdAndDelete(id);
    if (!removed) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({
      success: true,
      source: 'mongodb',
      message: 'Product deleted successfully',
      data: removed,
    });
  } catch (error) {
    next(error);
  }
}
