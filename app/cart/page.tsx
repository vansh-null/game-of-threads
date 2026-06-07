'use client'
import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQty, getTotal } = useCartStore()

  if (items.length === 0) return (
    <main style={{ textAlign: 'center', padding: '8rem 2rem' }}>
      <p style={{ fontFamily: 'Cinzel, serif', fontSize: 24, marginBottom: 16 }}>Your cart is empty</p>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 14 }}>Looks like you haven't added anything yet.</p>
      <Link href="/shop" className="btn-primary">Start Shopping</Link>
    </main>
  )

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', marginBottom: 40 }}>Your Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'start' }}>
        
        {/* Items */}
        <div>
          {items.map((item: any, i: number) => (
            <div key={i} style={{ display: 'flex', gap: 20, padding: '24px 0', borderBottom: '1px solid #eee' }}>
              <div style={{ position: 'relative', width: 100, height: 130, flexShrink: 0, background: 'var(--cream2)' }}>
                {item.images?.[0] && <Image src={item.images[0]} alt={item.name} fill style={{ objectFit: 'cover' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: 15, marginBottom: 6 }}>{item.name}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Size: {item.size}</p>
                {item.color !== 'default' && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>Colour: {item.color}</p>}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <button onClick={() => updateQty(item.id, item.size, item.color, item.qty - 1)} style={{ width: 28, height: 28, border: '1px solid #ccc', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Minus size={12} />
                  </button>
                  <span style={{ fontSize: 15, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.size, item.color, item.qty + 1)} style={{ width: 28, height: 28, border: '1px solid #ccc', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Plus size={12} />
                  </button>
                </div>
                <p style={{ fontWeight: 700, fontSize: 16 }}>₹{item.price * item.qty}</p>
              </div>
              <button onClick={() => removeItem(item.id, item.size, item.color)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', alignSelf: 'flex-start', padding: 4 }}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ border: '1px solid #e5e5e5', padding: '2rem', position: 'sticky', top: 100 }}>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 18, marginBottom: 24 }}>Order Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span>₹{getTotal()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
            <span style={{ color: 'green' }}>{getTotal() >= 999 ? 'FREE' : '₹99'}</span>
          </div>
          <div style={{ height: 1, background: '#eee', margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, fontWeight: 700, fontSize: 18 }}>
            <span>Total</span>
            <span>₹{getTotal() >= 999 ? getTotal() : getTotal() + 99}</span>
          </div>
          <Link href="/checkout" className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block', boxSizing: 'border-box' }}>
            Proceed to Checkout
          </Link>
          <Link href="/shop" style={{ display: 'block', textAlign: 'center', marginTop: 14, fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none' }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  )
}