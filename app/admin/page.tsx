'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const ADMIN_KEY = 'admin123'
const ORDER_STATUSES = ['received', 'stitching', 'packed', 'shipped', 'delivered']

const api = async (url: string, method = 'GET', body?: any) => {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-admin-key': ADMIN_KEY },
    body: body ? JSON.stringify(body) : undefined,
  })
  return res.json()
}

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'orders' | 'products' | 'add'>('orders')
  const [orders, setOrders] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', price: '', original_price: '', category: '',
    description: '', sizes: '', colors: '', images: '', stock: '10'
  })

  useEffect(() => { if (auth) { fetchOrders(); fetchProducts() } }, [auth])

  const fetchOrders = async () => {
    const data = await api('/api/admin/orders')
    setOrders(Array.isArray(data) ? data : [])
  }

  const fetchProducts = async () => {
    const data = await api('/api/admin/products')
    setProducts(Array.isArray(data) ? data : [])
  }

  const updateOrderStatus = async (id: string, status: string) => {
    await api('/api/admin/orders', 'PATCH', { id, order_status: status })
    fetchOrders()
  }

  const toggleProduct = async (id: string, val: boolean) => {
    await api('/api/admin/products', 'PATCH', { id, is_active: val })
    fetchProducts()
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return
    await api('/api/admin/products', 'DELETE', { id })
    fetchProducts()
  }

  const addProduct = async () => {
    if (!form.name || !form.price) return alert('Name and price required')
    setLoading(true)
    const result = await api('/api/admin/products', 'POST', {
      name: form.name,
      price: Number(form.price),
      original_price: form.original_price ? Number(form.original_price) : null,
      category: form.category,
      description: form.description,
      sizes: form.sizes.split(',').map(s => s.trim()).filter(Boolean),
      colors: form.colors.split(',').map(s => s.trim()).filter(Boolean),
      images: form.images.split(',').map(s => s.trim()).filter(Boolean),
      stock: Number(form.stock),
      is_active: true
    })
    setLoading(false)
    if (result.error) return alert('Error: ' + result.error.message)
    setForm({ name: '', price: '', original_price: '', category: '', description: '', sizes: '', colors: '', images: '', stock: '10' })
    setTab('products')
    fetchProducts()
    alert('Product added!')
  }

  const statusColor: any = {
    received: '#888', stitching: '#C9A84C', packed: '#1a7abf', shipped: '#6b35bf', delivered: '#2d9e5f'
  }

  if (!auth) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dark)' }}>
      <div style={{ background: '#1a1a1a', border: '1px solid var(--gold)', padding: '3rem', width: 360, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 20, marginBottom: 8 }}>ADMIN</div>
        <div style={{ color: '#888', fontSize: 12, marginBottom: 28 }}>Game of Threads</div>
        <input type="password" placeholder="Enter password" value={pw}
          onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && pw === ADMIN_KEY && setAuth(true)}
          style={{ marginBottom: 16, background: '#111', border: '1px solid #444', color: '#fff', padding: '10px 14px', width: '100%' }} />
        <button onClick={() => pw === ADMIN_KEY ? setAuth(true) : alert('Wrong password')}
          className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
          Enter
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f9f9f9' }}>
      <div style={{ background: 'var(--dark)', padding: '0 2rem', display: 'flex', alignItems: 'center', gap: 32, height: 56, borderBottom: '1px solid var(--gold)' }}>
        <span style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 14, letterSpacing: 2 }}>GOT ADMIN</span>
        {(['orders', 'products', 'add'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Cinzel, serif', fontSize: 12,
            letterSpacing: 2, textTransform: 'uppercase', color: tab === t ? 'var(--gold)' : '#888',
            borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent', padding: '0 0 2px'
          }}>{t === 'add' ? '+ Add Product' : t}</button>
        ))}
        <button onClick={() => setAuth(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: 12 }}>Logout</button>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>

        {tab === 'orders' && (
          <div>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 20, marginBottom: 24 }}>Orders ({orders.length})</h2>
            {orders.length === 0 && <p style={{ color: '#888' }}>No orders yet.</p>}
            {orders.map(order => (
              <div key={order.id} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 4, padding: '1.5rem', marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <p style={{ fontFamily: 'Cinzel, serif', fontWeight: 600, fontSize: 15 }}>{order.customer_name}</p>
                    <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{order.customer_phone} · {order.customer_email}</p>
                    <p style={{ fontSize: 13, color: '#555', marginTop: 4 }}>{order.address}, {order.city}, {order.state} – {order.pincode}</p>
                    <p style={{ fontSize: 12, color: '#aaa', marginTop: 4 }}>{new Date(order.created_at).toLocaleString('en-IN')}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontFamily: 'Cinzel, serif', fontSize: 18, fontWeight: 700 }}>₹{order.total}</p>
                    <select value={order.order_status}
                      onChange={e => updateOrderStatus(order.id, e.target.value)}
                      style={{ marginTop: 8, padding: '6px 10px', border: '1px solid #ddd', fontSize: 12, color: statusColor[order.order_status] || '#333', fontWeight: 600 }}>
                      {ORDER_STATUSES.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f0f0f0' }}>
                  {order.items?.map((item: any, i: number) => (
                    <span key={i} style={{ fontSize: 13, color: '#555', marginRight: 16 }}>
                      {item.name} × {item.qty} ({item.size}{item.color !== 'default' ? `, ${item.color}` : ''}) — ₹{item.price * item.qty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'products' && (
          <div>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 20, marginBottom: 24 }}>Products ({products.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {products.map(p => (
                <div key={p.id} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 4, overflow: 'hidden', opacity: p.is_active ? 1 : 0.5 }}>
                  <div style={{ position: 'relative', height: 200, background: '#f5f5f5' }}>
                    {p.images?.[0] && p.images[0].startsWith('http') && (
                      <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: 'cover' }} sizes="280px" />
                    )}
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontFamily: 'Cinzel, serif', fontWeight: 600, marginBottom: 4 }}>{p.name}</p>
                    <p style={{ fontSize: 14, color: '#888', marginBottom: 12 }}>₹{p.price} · {p.category}</p>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => toggleProduct(p.id, !p.is_active)} style={{ flex: 1, padding: '7px', border: '1px solid #ddd', background: 'none', cursor: 'pointer', fontSize: 12 }}>
                        {p.is_active ? 'Hide' : 'Show'}
                      </button>
                      <button onClick={() => deleteProduct(p.id)} style={{ flex: 1, padding: '7px', border: '1px solid #ffcccc', background: '#fff5f5', cursor: 'pointer', fontSize: 12, color: '#c00' }}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'add' && (
          <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 20, marginBottom: 24 }}>Add New Product</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              <input placeholder="Product name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <input placeholder="Price (₹) *" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                <input placeholder="Original price (₹)" value={form.original_price} onChange={e => setForm({ ...form, original_price: e.target.value })} />
              </div>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                <option value="">Select category</option>
                {['tshirts', 'shirts', 'bottoms', 'dresses', 'co-ords', 'accessories'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                rows={3} style={{ padding: '10px 14px', border: '1px solid #ccc', fontFamily: 'Raleway, sans-serif', fontSize: 14, resize: 'vertical' }} />
              <input placeholder="Sizes: S, M, L, XL" value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} />
              <input placeholder="Colors: Black, White" value={form.colors} onChange={e => setForm({ ...form, colors: e.target.value })} />
              <input placeholder="Image URLs (comma separated)" value={form.images} onChange={e => setForm({ ...form, images: e.target.value })} />
              <input placeholder="Stock quantity" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
              <button onClick={addProduct} disabled={loading} className="btn-primary" style={{ textAlign: 'center', opacity: loading ? 0.6 : 1 }}>
                {loading ? 'Adding...' : 'Add Product'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}