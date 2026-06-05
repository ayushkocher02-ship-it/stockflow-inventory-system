import { useCallback, useEffect, useState } from 'react'
import { api } from './api'

const TABS = ['Products', 'Customers', 'Orders', 'Inventory']

function Alert({ message, type = 'error', onClose }) {
  if (!message) return null
  return (
    <div className={`alert alert-${type}`}>
      {message}
      {onClose && (
        <button className="btn-sm" style={{ float: 'right', background: 'transparent', color: 'inherit' }} onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}

function StockBadge({ quantity }) {
  if (quantity === 0) return <span className="badge badge-danger">Out of stock</span>
  if (quantity < 10) return <span className="badge badge-warning">Low ({quantity})</span>
  return <span className="badge badge-success">{quantity} in stock</span>
}

function ProductsPanel({ onDataChange }) {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name: '', sku: '', description: '', price: '', stock_quantity: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    setProducts(await api.getProducts())
  }, [])

  useEffect(() => { load() }, [load])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await api.createProduct({
        name: form.name,
        sku: form.sku,
        description: form.description || null,
        price: parseFloat(form.price),
        stock_quantity: parseInt(form.stock_quantity, 10),
      })
      setForm({ name: '', sku: '', description: '', price: '', stock_quantity: '' })
      setSuccess('Product created successfully')
      await load()
      onDataChange?.()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await api.deleteProduct(id)
      await load()
      onDataChange?.()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <Alert message={error} onClose={() => setError('')} />
      <Alert message={success} type="success" onClose={() => setSuccess('')} />

      <div className="card">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              SKU (unique)
              <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            </label>
            <label>
              Price
              <input required type="number" step="0.01" min="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </label>
            <label>
              Stock Quantity
              <input required type="number" min="0" value={form.stock_quantity} onChange={(e) => setForm({ ...form, stock_quantity: e.target.value })} />
            </label>
            <label style={{ gridColumn: '1 / -1' }}>
              Description
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </label>
          </div>
          <button type="submit" className="btn-primary">Add Product</button>
        </form>
      </div>

      <div className="card">
        <h2>Product List</h2>
        {products.length === 0 ? (
          <p className="empty">No products yet. Add your first product above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td><code>{p.sku}</code></td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td><StockBadge quantity={p.stock_quantity} /></td>
                  <td>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function CustomersPanel() {
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    setCustomers(await api.getCustomers())
  }, [])

  useEffect(() => { load() }, [load])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await api.createCustomer({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        address: form.address || null,
      })
      setForm({ name: '', email: '', phone: '', address: '' })
      setSuccess('Customer created successfully')
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this customer?')) return
    try {
      await api.deleteCustomer(id)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <Alert message={error} onClose={() => setError('')} />
      <Alert message={success} type="success" onClose={() => setSuccess('')} />

      <div className="card">
        <h2>Add Customer</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Email (unique)
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Phone
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label style={{ gridColumn: '1 / -1' }}>
              Address
              <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </label>
          </div>
          <button type="submit" className="btn-primary">Add Customer</button>
        </form>
      </div>

      <div className="card">
        <h2>Customer List</h2>
        {customers.length === 0 ? (
          <p className="empty">No customers yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone || '—'}</td>
                  <td>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function OrdersPanel({ refreshKey }) {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [customerId, setCustomerId] = useState('')
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    const [o, c, p] = await Promise.all([api.getOrders(), api.getCustomers(), api.getProducts()])
    setOrders(o)
    setCustomers(c)
    setProducts(p)
  }, [])

  useEffect(() => { load() }, [load, refreshKey])

  const addItem = () => setItems([...items, { product_id: '', quantity: 1 }])
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index))
  const updateItem = (index, field, value) => {
    const next = [...items]
    next[index] = { ...next[index], [field]: value }
    setItems(next)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      const payload = {
        customer_id: parseInt(customerId, 10),
        items: items.map((item) => ({
          product_id: parseInt(item.product_id, 10),
          quantity: parseInt(item.quantity, 10),
        })),
      }
      await api.createOrder(payload)
      setSuccess('Order placed successfully — stock has been reduced')
      setCustomerId('')
      setItems([{ product_id: '', quantity: 1 }])
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <Alert message={error} onClose={() => setError('')} />
      <Alert message={success} type="success" onClose={() => setSuccess('')} />

      <div className="card">
        <h2>Place Order</h2>
        {customers.length === 0 || products.length === 0 ? (
          <p className="empty">Add at least one customer and one product before placing orders.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <label>
                Customer
                <select required value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                  <option value="">Select customer</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="order-items">
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Order Items</strong>
              {items.map((item, index) => (
                <div key={index} className="order-item-row">
                  <label>
                    Product
                    <select
                      required
                      value={item.product_id}
                      onChange={(e) => updateItem(index, 'product_id', e.target.value)}
                    >
                      <option value="">Select product</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id} disabled={p.stock_quantity === 0}>
                          {p.name} ({p.sku}) — {p.stock_quantity} available — ${Number(p.price).toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Quantity
                    <input
                      required
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                    />
                  </label>
                  {items.length > 1 && (
                    <button type="button" className="btn-danger btn-sm" onClick={() => removeItem(index)}>×</button>
                  )}
                </div>
              ))}
            </div>

            <div className="actions">
              <button type="button" onClick={addItem}>+ Add Item</button>
              <button type="submit" className="btn-primary">Place Order</button>
            </div>
          </form>
        )}
      </div>

      <div className="card">
        <h2>Order History</h2>
        {orders.length === 0 ? (
          <p className="empty">No orders yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.customer_name}</td>
                  <td>
                    {o.items.map((item) => (
                      <div key={item.id} style={{ fontSize: '0.85rem' }}>
                        {item.product_name} × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>${Number(o.total_amount).toFixed(2)}</td>
                  <td><span className="badge badge-success">{o.status}</span></td>
                  <td>{new Date(o.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function InventoryPanel({ refreshKey }) {
  const [inventory, setInventory] = useState([])

  useEffect(() => {
    api.getInventory().then(setInventory)
  }, [refreshKey])

  return (
    <div className="card">
      <h2>Inventory Tracking</h2>
      {inventory.length === 0 ? (
        <p className="empty">No inventory data. Add products to track stock.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock Level</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.product_id}>
                <td>{item.product_name}</td>
                <td><code>{item.sku}</code></td>
                <td>${Number(item.price).toFixed(2)}</td>
                <td><StockBadge quantity={item.stock_quantity} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Products')
  const [refreshKey, setRefreshKey] = useState(0)

  const handleDataChange = () => setRefreshKey((k) => k + 1)

  return (
    <div className="app">
      <header>
        <h1>StockFlow Inventory Management System</h1>
        <p>Manage products, customers, orders and inventory operations efficiently.</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === 'Products' && <ProductsPanel onDataChange={handleDataChange} />}
      {activeTab === 'Customers' && <CustomersPanel />}
      {activeTab === 'Orders' && <OrdersPanel refreshKey={refreshKey} />}
      {activeTab === 'Inventory' && <InventoryPanel refreshKey={refreshKey} />}
    </div>
  )
}
