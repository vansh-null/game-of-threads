import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

export default async function SearchPage({ searchParams }: any) {
  const sp = await searchParams
  const q = sp?.q || ''

  let products: any[] = []
  if (q) {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .or(`name.ilike.%${q}%,description.ilike.%${q}%,category.ilike.%${q}%`)
    products = data || []
  }

  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: 40 }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 12 }}>SEARCH</p>
        <form action="/search" method="GET" style={{ display: 'flex', gap: 12, maxWidth: 500 }}>
          <input name="q" defaultValue={q} placeholder="Search products..." autoFocus />
          <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Search</button>
        </form>
      </div>

      {q && (
        <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 14 }}>
          {products.length} result{products.length !== 1 ? 's' : ''} for "{q}"
        </p>
      )}

      {products.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 32 }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {q && products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: 18, marginBottom: 12 }}>No results found</p>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Try a different search term</p>
          <Link href="/shop" className="btn-outline">Browse All Products</Link>
        </div>
      )}
    </main>
  )
}