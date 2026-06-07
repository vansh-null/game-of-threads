import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'

export default async function ShopPage({ searchParams }: any) {
  const sp = await searchParams
  const cat = sp?.category || 'all'
  
  let query = supabase.from('products').select('*').eq('is_active', true)
  if (cat !== 'all') query = query.eq('category', cat)
  const { data: products } = await query

  const categories = ['all', 'tshirts', 'shirts', 'bottoms', 'dresses', 'co-ords']

  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 10 }}>THE WARDROBE</p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', fontWeight: 600 }}>Our Collection</h1>
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
        {categories.map(c => (
          <a key={c} href={`/shop?category=${c}`} style={{
            padding: '8px 20px', border: '1px solid', fontSize: 12,
            letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none', fontFamily: 'Cinzel, serif',
            borderColor: cat === c ? 'var(--dark)' : '#ccc',
            background: cat === c ? 'var(--dark)' : 'transparent',
            color: cat === c ? 'var(--gold)' : 'var(--text-muted)',
            transition: 'all 0.2s'
          }}>
            {c}
          </a>
        ))}
      </div>

      {/* Products grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 32 }}>
        {products?.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      {(!products || products.length === 0) && (
        <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: 16, marginBottom: 8 }}>No products found</p>
          <p style={{ fontSize: 13 }}>Try a different category or check back soon.</p>
        </div>
      )}
    </main>
  )
}