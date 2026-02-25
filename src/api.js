async function request(endpoint, options = {}) {
  const url = endpoint;
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: { message: response.statusText } }));
    throw new Error(error.error?.message || 'Something went wrong');
  }

  if (response.status === 204) return null;
  return response.json();
}

export function getProducts() {
  return request('/odata/Products');
}

export function getProduct(id) {
  return request(`/odata/Products/${id}`);
}

export function createProduct(data) {
  return request('/odata/Products', { method: 'POST', body: JSON.stringify(data) });
}

export function updateProduct(id, data) {
  return request(`/odata/Products/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

export function deleteProduct(id) {
  return request(`/odata/Products/${id}`, { method: 'DELETE' });
}

export function getUsers() {
  return request('/odata/Users');
}

export function getUser(id) {
  return request(`/odata/Users/${id}`);
}

export function createUser(data) {
  return request('/odata/Users', { method: 'POST', body: JSON.stringify(data) });
}

export function updateUser(id, data) {
  return request(`/odata/Users/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

export function deleteUser(id) {
  return request(`/odata/Users/${id}`, { method: 'DELETE' });
}
