import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'

export default async function Home() {
  const { data: products } = await supabase
    .from('products').select('*').eq('is_active', true).limit(4)

  return (
    <main>
      {/* HERO */}
      <section style={{
        minHeight: '92vh', background: 'var(--dark)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '2rem',
        position: 'relative', overflow: 'hidden'
      }}>
        {/* decorative lines */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.04) 60px, rgba(201,168,76,0.04) 61px)', pointerEvents: 'none' }} />
        
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 6, color: 'var(--gold)', marginBottom: 24, textTransform: 'uppercase' }}>
          ✦ New Collection 2026 ✦
        </p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2.8rem, 9vw, 6rem)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.05, marginBottom: 12, letterSpacing: '-1px' }}>
          The Realm of
        </h1>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2.8rem, 9vw, 6rem)', fontWeight: 700, color: 'var(--gold)', lineHeight: 1.05, marginBottom: 32, letterSpacing: '-1px' }}>
          Fine Threads
        </h1>
        <p style={{ color: '#aaa', fontSize: 16, marginBottom: 48, maxWidth: 440, lineHeight: 1.8, fontWeight: 300 }}>
          Handcrafted fits. Made to order. Every piece stitched for the one who wears it.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/shop" className="btn-primary">Explore Collection</Link>
          <Link href="/about" className="btn-outline" style={{ color: 'var(--gold)', borderColor: 'var(--gold)' }}>Our Story</Link>
        </div>

        {/* scroll hint */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', color: 'var(--gold)', fontSize: 11, letterSpacing: 3, opacity: 0.5 }}>
          SCROLL ↓
        </div>
      </section>

      {/* BRAND STRIP */}
      <div style={{ background: 'var(--gold)', padding: '14px 2rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 4, color: 'var(--dark)' }}>
          FREE SHIPPING ABOVE ₹999 &nbsp;✦&nbsp; MADE TO ORDER &nbsp;✦&nbsp; EASY RETURNS
        </p>
      </div>

      {/* FEATURED PRODUCTS */}
      <section style={{ maxWidth: 1200, margin: '5rem auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 12 }}>THE COLLECTION</p>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 600 }}>New Arrivals</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 32 }}>
          {products?.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        {(!products || products.length === 0) && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>Collection coming soon. Check back!</p>
        )}
        <div style={{ textAlign: 'center', marginTop: 52 }}>
          <Link href="/shop" className="btn-outline">View Full Collection</Link>
        </div>
      </section>

      {/* WHY US */}
      <section style={{ background: 'var(--dark)', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 12 }}>THE OATH</p>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: 'var(--cream)' }}>Why Game of Threads?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {[
              { icon: '✦', title: 'Made to Order', desc: 'We stitch your piece only after you order. Zero waste, 100% fresh.' },
              { icon: '⚔', title: 'Premium Fabric', desc: 'Handpicked materials. Every thread chosen for quality and comfort.' },
              { icon: '🛡', title: 'Free Shipping', desc: 'Free delivery on orders above ₹999 anywhere in India.' },
              { icon: '♻', title: 'Easy Returns', desc: '7-day hassle-free return policy. No questions asked.' },
            ].map(f => (
              <div key={f.title} style={{ textAlign: 'center', padding: '2rem 1rem', border: '1px solid #333', borderRadius: 4 }}>
                <div style={{ fontSize: 28, marginBottom: 16, color: 'var(--gold)' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 14, letterSpacing: 2, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ color: '#888', fontSize: 13, lineHeight: 1.8 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}