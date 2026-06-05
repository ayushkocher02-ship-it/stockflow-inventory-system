const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }))
    const message = typeof error.detail === 'string'
      ? error.detail
      : JSON.stringify(error.detail)
    throw new Error(message || 'Request failed')
  }

  if (response.status === 204) return null
  return response.json()
}

export const api = {
  getProducts: () => request('/api/products'),
  createProduct: (data) => request('/api/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => request(`/api/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/api/products/${id}`, { method: 'DELETE' }),

  getCustomers: () => request('/api/customers'),
  createCustomer: (data) => request('/api/customers', { method: 'POST', body: JSON.stringify(data) }),
  updateCustomer: (id, data) => request(`/api/customers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCustomer: (id) => request(`/api/customers/${id}`, { method: 'DELETE' }),

  getOrders: () => request('/api/orders'),
  createOrder: (data) => request('/api/orders', { method: 'POST', body: JSON.stringify(data) }),

  getInventory: () => request('/api/inventory'),
  healthCheck: () => request('/api/health'),
}
