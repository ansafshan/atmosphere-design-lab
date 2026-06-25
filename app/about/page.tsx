'use client';
export default function About() {
  return (
    <main style={{ paddingTop: '100px' }}>
      <section className="section-padding">
        <div className="container">
          <h1 className="animate-on-scroll" style={{ maxWidth: '1000px', fontSize: 'clamp(3rem, 6vw, 6rem)' }}>Architecture is the thoughtful making of space.</h1>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container grid-2-asymmetric">
          <div className="animate-on-scroll">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80" alt="Lumina Studio Interior" style={{ borderRadius: 'var(--radius-sm)' }} />
          </div>
          <div className="animate-on-scroll delay-1" style={{ paddingLeft: '5%' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Our Vision</h2>
            <p>Founded on the principles of material truth and geometric clarity, Lumina Architecture has spent the last decade redefining residential and commercial environments. Our team of visionary architects and interior designers collaborate intimately with clients to manifest environments that are not just habitable, but deeply inspiring.</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <h2 className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '4rem' }}>Studio Leadership</h2>
          <div className="grid-3">
            {['Marcus Velius', 'Elena Rostova', 'James Chen'].map((name, idx) => (
              <div key={name} className={`animate-on-scroll delay-${idx}`}>
                <img src={`https://images.unsplash.com/photo-${idx === 0 ? '1560250097-0b93528c311a' : idx === 1 ? '1573496359142-b8d87734a5a2' : '1519085360753-af0119f7cbe7'}?auto=format&fit=crop&w=600&q=80`} alt={name} style={{ marginBottom: '1.5rem', filter: 'grayscale(100%)', transition: 'filter 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.filter = 'grayscale(0%)')} onMouseOut={(e) => (e.currentTarget.style.filter = 'grayscale(100%)')} />
                <h3>{name}</h3>
                <p style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>{idx === 0 ? 'Principal Architect' : idx === 1 ? 'Head of Interior Architecture' : 'Technical Director'}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}