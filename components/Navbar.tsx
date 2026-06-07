'use client'
import Link from 'next/link'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const count = useCartStore(s => s.getCount())
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const router = useRouter()

  const handleSearch = (e: any) => {
    e.preventDefault()
    if (searchQ.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQ.trim())}`)
      setSearchOpen(false)
      setSearchQ('')
    }
  }

  return (
    <>
      <nav style={{ background: 'var(--dark)', borderBottom: '1px solid var(--gold)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 18, letterSpacing: 3, lineHeight: 1 }}>GAME OF THREADS</div>
            <div style={{ fontFamily: 'Raleway, sans-serif', color: 'var(--gold-light)', fontSize: 8, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.7 }}>Wear Your Legacy</div>
          </Link>

          {/* Desktop */}
          <div className="desktop-nav" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {[['/', 'Home'], ['/shop', 'Shop'], ['/track', 'Track Order'], ['/about', 'About']].map(([href, label]) => (
              <Link key={href} href={href} style={{ color: 'var(--cream)', textDecoration: 'none', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', fontFamily: 'Raleway, sans-serif', opacity: 0.85 }}>
                {label}
              </Link>
            ))}
            <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', display: 'flex', alignItems: 'center' }}>
              <Search size={18} />
            </button>
            <Link href="/cart" style={{ position: 'relative', color: 'var(--gold)' }}>
              <ShoppingBag size={20} />
              {count > 0 && (
                <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--red-got)', color: '#fff', borderRadius: '50%', width: 17, height: 17, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                  {count}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile */}
          <div className="mobile-nav" style={{ display: 'none', alignItems: 'center', gap: 16 }}>
            <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)' }}>
              <Search size={18} />
            </button>
            <Link href="/cart" style={{ position: 'relative', color: 'var(--gold)' }}>
              <ShoppingBag size={20} />
              {count > 0 && (
                <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--red-got)', color: '#fff', borderRadius: '50%', width: 17, height: 17, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: 'var(--gold)', cursor: 'pointer' }}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search bar dropdown */}
        {searchOpen && (
          <div style={{ background: 'var(--dark2)', borderTop: '1px solid #333', padding: '1rem 1.5rem' }}>
            <form onSubmit={handleSearch} style={{ maxWidth: 500, margin: '0 auto', display: 'flex', gap: 10 }}>
              <input
                autoFocus
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="Search products..."
                style={{ flex: 1, background: '#111', border: '1px solid #444', color: '#fff', fontFamily: 'Raleway, sans-serif' }}
              />
              <button type="submit" className="btn-primary" style={{ padding: '10px 20px' }}>Go</button>
            </form>
          </div>
        )}
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'var(--dark)', borderBottom: '1px solid #333', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 70, zIndex: 99 }}>
          {[['/', 'Home'], ['/shop', 'Shop'], ['/track', 'Track Order'], ['/about', 'About']].map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} style={{ color: 'var(--cream)', textDecoration: 'none', fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', fontFamily: 'Cinzel, sans-serif' }}>
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-nav { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
      `}</style>
    </>
  )
}