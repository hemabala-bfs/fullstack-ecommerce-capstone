const RAW_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const API_BASE_URL = RAW_BASE_URL.replace(/\/$/, '');

async function request(path, options = {}) {
  const { headers = {}, ...rest } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...rest,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage =
      payload?.errors?.join(', ') || payload?.message || `Request failed (${response.status})`;
    const err = new Error(errorMessage);
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export async function fetchHealth() {
  return request('/health');
}

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'All') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  return request(`/products${qs ? `?${qs}` : ''}`);
}

export async function fetchProductById(id) {
  return request(`/products/${encodeURIComponent(id)}`);
}

export async function verifyAdminPasscode(passcode) {
  return request('/admin/verify', {
    method: 'POST',
    headers: {
      'x-admin-passcode': passcode,
    },
  });
}

export async function createProduct(productData, passcode) {
  return request('/products', {
    method: 'POST',
    headers: {
      'x-admin-passcode': passcode,
    },
    body: JSON.stringify(productData),
  });
}

export async function updateProduct(id, productData, passcode) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'x-admin-passcode': passcode,
    },
    body: JSON.stringify(productData),
  });
}

export async function deleteProduct(id, passcode) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      'x-admin-passcode': passcode,
    },
  });
}
