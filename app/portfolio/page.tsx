import Link from 'next/link';

export default function Portfolio() {
  const projects = [
    { title: 'The Glass Pavilion', cat: 'Residential', img: '1600607687939-ce8a6c25118c', delay: '' },
    { title: 'Oakhaven Estate', cat: 'Interior Architecture', img: '1512917774080-9991f1c4c750', delay: 'delay-1' },
    { title: 'Lumina Headquarters', cat: 'Commercial', img: '1600585154340-be6161a56a0c', delay: 'delay-2' },
    { title: 'Coastal Retreat', cat: 'Residential', img: '1600566753190-17f0baa2a6c3', delay: '' },
    { title: 'The Foundry Loft', cat: 'Interior Architecture', img: '1600210492486-724fe5c67fb0', delay: 'delay-1' },
    { title: 'Alpine Resonance', cat: 'Residential', img: '1600585154526-990dced4ea0d', delay: 'delay-2' },
  ];

  return (
    <main style={{ paddingTop: '120px', paddingBottom: 'var(--space-xl)' }}>
      <section className="container animate-on-scroll" style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
        <h1>Selected Works</h1>
        <p style={{ margin: '0 auto', maxWidth: '600px' }}>A curated selection of our most recent architectural and interior interventions.</p>
      </section>

      <section className="container portfolio-grid">
        {projects.map((proj, i) => (
          <Link href="/portfolio/project-detail" key={i} className={`portfolio-item animate-on-scroll ${proj.delay}`}>
            <img src={`https://images.unsplash.com/photo-${proj.img}?auto=format&fit=crop&w=800&q=80`} alt={proj.title} className="portfolio-image" />
            <div className="portfolio-overlay">
              <h3>{proj.title}</h3>
              <p>{proj.cat}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}