'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

const STATUS_STEPS = ['received', 'stitching', 'packed', 'shipped', 'delivered']

const STATUS_LABELS: any = {
  received: 'Order Received',
  stitching: 'Being Stitched',
  packed: 'Packed & Ready',
  shipped: 'Out for Delivery',
  delivered: 'Delivered'
}

const STATUS_DESC: any = {
  received: 'We have received your order and will start stitching soon.',
  stitching: 'Your fit is being handcrafted with care.',
  packed: 'Your order is packed and ready for pickup.',
  shipped: 'Your order is on its way!',
  delivered: 'Your order has been delivered. Wear it well! ✦'
}

export default function TrackPage() {
  const [input, setInput] = useState('')
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const track = async () => {
    if (!input.trim()) return
    setLoading(true)
    setNotFound(false)
    setOrder(null)

    const { data } = await supabase
      .from('orders')
      .select('*')
      .or(`id.eq.${input.trim()},customer_phone.eq.${input.trim()}`)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    setLoading(false)
    if (!data) { setNotFound(true); return }
    setOrder(data)
  }

  const currentStep = order ? STATUS_STEPS.indexOf(order.order_status) : -1

  return (
    <main style={{ maxWidth: 700, margin: '0 auto', padding: '4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 12 }}>ORDER STATUS</p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', marginBottom: 12 }}>Track Your Order</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Enter your Order ID or phone number</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
        <input
          placeholder="Order ID or phone number"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && track()}
          style={{ flex: 1 }}
        />
        <button onClick={track} disabled={loading} className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
          {loading ? '...' : 'Track'}
        </button>
      </div>

      {notFound && (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <p style={{ fontFamily: 'Cinzel, serif', marginBottom: 8 }}>Order not found</p>
          <p style={{ fontSize: 13 }}>Check your Order ID or phone number and try again.</p>
        </div>
      )}

      {order && (
        <div>
          <div style={{ background: '#fff', border: '1px solid #e5e5e5', padding: '1.5rem', marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: 16, marginBottom: 4 }}>{order.customer_name}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: 20, fontWeight: 700 }}>₹{order.total}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>COD</p>
              </div>
            </div>
            <div style={{ fontSize: 13, color: '#555' }}>
              {order.items?.map((item: any, i: number) => (
                <span key={i} style={{ marginRight: 16 }}>
                  {item.name} × {item.qty} ({item.size})
                </span>
              ))}
            </div>
          </div>

          {/* Status stepper */}
          <div style={{ background: '#fff', border: '1px solid #e5e5e5', padding: '2rem' }}>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: 13, letterSpacing: 2, marginBottom: 32, color: 'var(--gold)' }}>
              {STATUS_LABELS[order.order_status]?.toUpperCase()}
            </p>

            <div style={{ position: 'relative' }}>
              {/* Progress line */}
              <div style={{ position: 'absolute', top: 16, left: 16, right: 16, height: 2, background: '#e5e5e5', zIndex: 0 }} />
              <div style={{
                position: 'absolute', top: 16, left: 16, height: 2, zIndex: 1,
                background: 'var(--gold)',
                width: currentStep >= 0 ? `${(currentStep / (STATUS_STEPS.length - 1)) * (100 - (32 / 6))}%` : '0%',
                transition: 'width 0.5s'
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
                {STATUS_STEPS.map((step, i) => (
                  <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, flex: 1 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: i <= currentStep ? 'var(--dark)' : '#e5e5e5',
                      border: i === currentStep ? '3px solid var(--gold)' : '3px solid transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.3s'
                    }}>
                      {i < currentStep && <span style={{ color: 'var(--gold)', fontSize: 14 }}>✓</span>}
                      {i === currentStep && <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--gold)', display: 'block' }} />}
                    </div>
                    <p style={{ fontSize: 10, textAlign: 'center', color: i <= currentStep ? 'var(--dark)' : '#bbb', fontWeight: i === currentStep ? 600 : 400, lineHeight: 1.3 }}>
                      {STATUS_LABELS[step].toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p style={{ textAlign: 'center', fontSize: 14, color: '#666', marginTop: 32, lineHeight: 1.7 }}>
              {STATUS_DESC[order.order_status]}
            </p>
          </div>
        </div>
      )}
    </main>
  )
}