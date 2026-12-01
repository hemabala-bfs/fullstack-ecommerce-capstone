import { after, before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import app from '../app.js';
import { resetDemoStore } from '../controllers/productController.js';

let server;
let baseUrl;
const DEMO_PASSCODE = process.env.ADMIN_PASSCODE || 'shopsphere-demo-2026';

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

beforeEach(() => {
  resetDemoStore();
});

describe('ShopSphere Backend REST API', () => {
  it('GET /api/health returns service and database status', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.status, 'ok');
    assert.equal(body.database.mode, 'demo');
  });

  it('GET /api/products returns seeded sample products', async () => {
    const res = await fetch(`${baseUrl}/api/products`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.count >= 12);
    assert.equal(body.data.length, body.count);
  });

  it('GET /api/products supports category, search, inStock, and price sorting', async () => {
    const catRes = await fetch(`${baseUrl}/api/products?category=Electronics`);
    const catBody = await catRes.json();
    assert.equal(catRes.status, 200);
    assert.ok(catBody.data.length > 0);
    assert.ok(catBody.data.every((p) => p.category === 'Electronics'));

    const searchRes = await fetch(`${baseUrl}/api/products?search=Headphones`);
    const searchBody = await searchRes.json();
    assert.equal(searchRes.status, 200);
    assert.ok(searchBody.data.some((p) => p.name.includes('Headphones')));

    const stockRes = await fetch(`${baseUrl}/api/products?inStock=true`);
    const stockBody = await stockRes.json();
    assert.ok(stockBody.data.every((p) => p.stock > 0));

    const sortRes = await fetch(`${baseUrl}/api/products?sort=price-asc`);
    const sortBody = await sortRes.json();
    for (let i = 1; i < sortBody.data.length; i += 1) {
      assert.ok(sortBody.data[i].price >= sortBody.data[i - 1].price);
    }
  });

  it('GET /api/products/:id fetches a single product and returns 404 when missing', async () => {
    const listRes = await fetch(`${baseUrl}/api/products`);
    const listBody = await listRes.json();
    const firstId = listBody.data[0]._id;

    const detailRes = await fetch(`${baseUrl}/api/products/${firstId}`);
    assert.equal(detailRes.status, 200);
    const detailBody = await detailRes.json();
    assert.equal(detailBody.data._id, firstId);

    const missingRes = await fetch(`${baseUrl}/api/products/670000000000000000009999`);
    assert.equal(missingRes.status, 404);
  });

  it('POST /api/admin/verify enforces demo admin passcode', async () => {
    const failRes = await fetch(`${baseUrl}/api/admin/verify`, {
      method: 'POST',
      headers: { 'x-admin-passcode': 'wrong-passcode' },
    });
    assert.equal(failRes.status, 401);

    const okRes = await fetch(`${baseUrl}/api/admin/verify`, {
      method: 'POST',
      headers: { 'x-admin-passcode': DEMO_PASSCODE },
    });
    assert.equal(okRes.status, 200);
  });

  it('POST, PUT, and DELETE /api/products enforce auth, validation, and full CRUD lifecycle', async () => {
    const newProduct = {
      name: 'Studio Desk Monitor Stand',
      description: 'Anodized aluminum dual-height monitor riser with integrated cable channel.',
      price: 89.99,
      category: 'Home & Living',
      image: '/images/fallback-product.svg',
      rating: 4.7,
      stock: 15,
      featured: true,
    };

    const unauthRes = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });
    assert.equal(unauthRes.status, 401);

    const invalidRes = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': DEMO_PASSCODE,
      },
      body: JSON.stringify({ name: 'A', price: -5 }),
    });
    assert.equal(invalidRes.status, 400);
    const invalidBody = await invalidRes.json();
    assert.equal(invalidBody.success, false);
    assert.ok(Array.isArray(invalidBody.errors));

    const createRes = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': DEMO_PASSCODE,
      },
      body: JSON.stringify(newProduct),
    });
    assert.equal(createRes.status, 201);
    const createdBody = await createRes.json();
    const createdId = createdBody.data._id;
    assert.equal(createdBody.data.name, newProduct.name);

    const updateRes = await fetch(`${baseUrl}/api/products/${createdId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': DEMO_PASSCODE,
      },
      body: JSON.stringify({ stock: 42, price: 79.99 }),
    });
    assert.equal(updateRes.status, 200);
    const updatedBody = await updateRes.json();
    assert.equal(updatedBody.data.stock, 42);
    assert.equal(updatedBody.data.price, 79.99);

    const deleteRes = await fetch(`${baseUrl}/api/products/${createdId}`, {
      method: 'DELETE',
      headers: { 'x-admin-passcode': DEMO_PASSCODE },
    });
    assert.equal(deleteRes.status, 200);

    const afterDeleteRes = await fetch(`${baseUrl}/api/products/${createdId}`);
    assert.equal(afterDeleteRes.status, 404);
  });

  it('Unknown API route returns structured 404 JSON', async () => {
    const res = await fetch(`${baseUrl}/api/non-existent`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
  });
});
