import Link from 'next/link'
export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', borderTop: '1px solid var(--gold)', padding: '3rem 1.5rem', marginTop: '5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40 }}>
        <div>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 16, letterSpacing: 3, marginBottom: 12 }}>GAME OF THREADS</div>
          <p style={{ color: '#888', fontSize: 13, lineHeight: 1.8 }}>Handcrafted fits, made to order.<br />No waste. No fast fashion.<br />Just your story, stitched.</p>
        </div>
        <div>
          <div style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: 3, marginBottom: 16, textTransform: 'uppercase' }}>Quick Links</div>
          {['Shop', 'About', 'Track Order', 'Search', 'Contact'].map(l => {
            const href = l === 'Track Order' ? '/track' : l === 'Search' ? '/search' : l === 'Shop' ? '/shop' : l === 'About' ? '/about' : '#'
            return (
              <div key={l} style={{ marginBottom: 8 }}>
                <Link href={href} style={{ color: '#888', fontSize: 13, textDecoration: 'none' }}>{l}</Link>
              </div>
            )
          })}
        </div>
        <div>
          <div style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: 3, marginBottom: 16, textTransform: 'uppercase' }}>Contact</div>
          <p style={{ color: '#888', fontSize: 13, lineHeight: 1.8 }}>
            Kopargaon, Maharashtra<br />
            gameofthreads@gmail.com<br />
            Instagram: @gameofthreads
          </p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #333', marginTop: 40, paddingTop: 24, textAlign: 'center', color: '#555', fontSize: 12 }}>
        © 2026 Game of Threads. Made with ❤️ by Vansh & Vaishnavi.
      </div>
    </footer>
  )
}