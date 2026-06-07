import Link from 'next/link'

export default function OrderSuccess() {
  return (
    <main style={{ textAlign: 'center', padding: '8rem 2rem', maxWidth: 600, margin: '0 auto' }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>✦</div>
      <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', marginBottom: 16 }}>Order Placed!</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.8, marginBottom: 40 }}>
        Thank you for your order. We'll start stitching your fit right away.<br />
        You'll receive a confirmation shortly.
      </p>
      <Link href="/shop" className="btn-primary">Continue Shopping</Link>
    </main>
  )
}