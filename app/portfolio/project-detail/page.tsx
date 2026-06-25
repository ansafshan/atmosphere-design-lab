import Link from 'next/link';

export default function ProjectDetail() {
  return (
    <main style={{ paddingTop: '100px' }}>
      <section className="container animate-on-scroll">
        <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80" alt="Exterior" style={{ width: '100%', height: '70vh', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
      </section>

      <section className="container" style={{ maxWidth: '1000px', marginTop: 'var(--space-lg)' }}>
        <div className="animate-on-scroll">
          <h1>The Glass Pavilion</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-main)' }}>A study in transparency and environmental integration...</p>
        </div>

        <div className="project-meta animate-on-scroll">
          {[{ l: 'Client', v: 'Private' }, { l: 'Location', v: 'Hudson Valley, NY' }, { l: 'Completion', v: '2025' }].map(m => (
            <div className="meta-item" key={m.l}>
              <h4>{m.l}</h4>
              <p>{m.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container grid-2" style={{ marginBottom: 'var(--space-xl)' }}>
        <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80" alt="Detail 1" className="animate-on-scroll" style={{ width: '100%', height: '600px', objectFit: 'cover' }} />
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80" alt="Detail 2" className="animate-on-scroll delay-1" style={{ width: '100%', height: '600px', objectFit: 'cover', transform: 'translateY(40px)' }} />
      </section>

      <section className="container" style={{ textAlign: 'center', padding: 'var(--space-lg) 0', borderTop: '1px solid var(--color-border)' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '1rem' }}>Next Project</p>
        <Link href="#" style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--color-text-main)' }}>Oakhaven Estate &rarr;</Link>
      </section>
    </main>
  );
}