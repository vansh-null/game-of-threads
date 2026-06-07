import Link from 'next/link'

export default function AboutPage() {
  return (
    <main>
      <section style={{ background: 'var(--dark)', padding: '6rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 16 }}>OUR STORY</p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--cream)', marginBottom: 24, lineHeight: 1.2 }}>
          Born from a Dorm Room.<br />
          <span style={{ color: 'var(--gold)' }}>Built for the Bold.</span>
        </h1>
        <p style={{ color: '#aaa', fontSize: 16, maxWidth: 580, margin: '0 auto', lineHeight: 1.9 }}>
          Game of Threads started as a final-year project between two friends — Vansh and Vaishnavi — who believed clothing should mean something. No fast fashion. No mass production. Every piece made after you order it.
        </p>
      </section>

      <section style={{ maxWidth: 900, margin: '5rem auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 48 }}>
        {[
          { name: 'Vansh Badjate', role: 'Co-Founder & Tech', desc: 'Final year AI/ML student. Built every pixel of this store.' },
          { name: 'Vaishnavi Nikumbh', role: 'Co-Founder & Design', desc: 'The creative eye behind every design and collection.' },
        ].map(p => (
          <div key={p.name} style={{ textAlign: 'center', padding: '2rem', border: '1px solid var(--cream2)' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--cream2)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cinzel, serif', fontSize: 24, color: 'var(--dark)' }}>
              {p.name[0]}
            </div>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: 16, marginBottom: 6 }}>{p.name}</p>
            <p style={{ fontSize: 12, color: 'var(--gold)', letterSpacing: 2, marginBottom: 12 }}>{p.role}</p>
            <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7 }}>{p.desc}</p>
          </div>
        ))}
      </section>

      <section style={{ background: 'var(--dark)', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: 11, letterSpacing: 5, color: 'var(--gold)', marginBottom: 16 }}>THE OATH</p>
        <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', color: 'var(--cream)', marginBottom: 40 }}>What we stand for</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, maxWidth: 900, margin: '0 auto' }}>
          {[
            ['✦', 'Zero Waste', 'Made only when ordered. No overproduction.'],
            ['⚔', 'Quality First', 'Premium fabric, premium stitch. Always.'],
            ['🛡', 'Fair Price', 'No middlemen. Direct to you.'],
            ['♻', 'Your Story', 'Every piece is made for you, not a shelf.'],
          ].map(([icon, title, desc]) => (
            <div key={title as string} style={{ padding: '1.5rem', border: '1px solid #333' }}>
              <div style={{ fontSize: 24, marginBottom: 12 }}>{icon}</div>
              <p style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 13, letterSpacing: 1, marginBottom: 8 }}>{title}</p>
              <p style={{ color: '#888', fontSize: 13, lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48 }}>
          <Link href="/shop" className="btn-primary">Shop the Collection</Link>
        </div>
      </section>
    </main>
  )
}