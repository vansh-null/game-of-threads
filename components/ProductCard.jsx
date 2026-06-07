'use client'
import Link from 'next/link'
import Image from 'next/image'

export default function ProductCard({ product }) {
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null

  return (
    <Link href={`/shop/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ cursor: 'pointer', transition: 'transform 0.3s' }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
        <div style={{ position: 'relative', aspectRatio: '3/4', background: 'var(--cream2)', overflow: 'hidden', marginBottom: 14 }}>
          {product.images?.[0] && product.images[0].startsWith('http') && (
            <Image src={product.images[0]} alt={product.name} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 300px" />
          )}
          {discount && (
            <span style={{ position: 'absolute', top: 12, left: 12, background: 'var(--red-got)', color: '#fff', fontSize: 11, padding: '3px 8px', fontFamily: 'Raleway, sans-serif', fontWeight: 600 }}>
              -{discount}%
            </span>
          )}
        </div>
        <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 6, fontFamily: 'Cinzel, serif', letterSpacing: 1 }}>{product.name}</p>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--dark)' }}>₹{product.price}</span>
          {product.original_price && (
            <span style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'line-through' }}>₹{product.original_price}</span>
          )}
        </div>
      </div>
    </Link>
  )
}