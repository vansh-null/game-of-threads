'use client'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: ''
  })

  const shipping = getTotal() >= 999 ? 0 : 99
  const total = getTotal() + shipping

  const handleChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleOrder = async () => {
    const { name, email, phone, address, city, state, pincode } = form
    if (!name || !email || !phone || !address || !city || !state || !pincode)
      return toast.error('Fill all fields')
    if (items.length === 0) return toast.error('Cart is empty')

    setLoading(true)
    const { error } = await supabase.from('orders').insert({
      customer_name: name, customer_email: email, customer_phone: phone,
      address, city, state, pincode,
      items: items,
      total,
      payment_status: 'cod',
      order_status: 'received'
    })

    if (error) { toast.error('Order failed. Try again.'); setLoading(false); return }

    clearCart()
    toast.success('Order placed! 🎉')
    router.push('/order-success')
  }

  if (items.length === 0) return (
    <main style={{ textAlign: 'center', padding: '8rem 2rem' }}>
      <p style={{ fontFamily: 'Cinzel, serif', fontSize: 22, marginBottom: 20 }}>Nothing to checkout</p>
      <Link href="/shop" className="btn-primary">Go to Shop</Link>
    </main>
  )

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', marginBottom: 40 }}>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
        {/* Form */}
        <div>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: 13, letterSpacing: 3, marginBottom: 24, color: 'var(--gold)' }}>DELIVERY DETAILS</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <input name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} />
            <input name="phone" placeholder="Phone *" value={form.phone} onChange={handleChange} />
          </div>
          <input name="email" placeholder="Email *" value={form.email} onChange={handleChange} style={{ marginBottom: 14 }} />
          <input name="address" placeholder="Full Address *" value={form.address} onChange={handleChange} style={{ marginBottom: 14 }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <input name="city" placeholder="City *" value={form.city} onChange={handleChange} />
            <input name="pincode" placeholder="Pincode *" value={form.pincode} onChange={handleChange} />
          </div>
          <select name="state" value={form.state} onChange={handleChange} style={{ marginBottom: 28 }}>
            <option value="">Select State *</option>
            {['Maharashtra','Delhi','Karnataka','Tamil Nadu','Telangana','Gujarat','Rajasthan','Uttar Pradesh','West Bengal','Kerala','Punjab','Madhya Pradesh','Other'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <div style={{ background: '#fafafa', border: '1px solid #eee', padding: '1rem', marginBottom: 24, fontSize: 13 }}>
            <p style={{ fontWeight: 600, marginBottom: 6 }}>💵 Cash on Delivery</p>
            <p style={{ color: 'var(--text-muted)' }}>Pay when your order arrives. Safe & simple.</p>
          </div>

          <button onClick={handleOrder} disabled={loading} className="btn-primary" style={{ width: '100%', textAlign: 'center', opacity: loading ? 0.6 : 1 }}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>

        {/* Summary */}
        <div style={{ border: '1px solid #e5e5e5', padding: '2rem', alignSelf: 'start' }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: 16, marginBottom: 24 }}>Order Summary</p>
          {items.map((item: any, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: '#555' }}>{item.name} × {item.qty} <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({item.size})</span></span>
              <span style={{ fontWeight: 600 }}>₹{item.price * item.qty}</span>
            </div>
          ))}
          <div style={{ height: 1, background: '#eee', margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
            <span style={{ color: shipping === 0 ? 'green' : 'inherit' }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, marginTop: 12 }}>
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </div>
    </main>
  )
}