'use client';
import Link from 'next/link';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Setup Intersection Observer to trigger animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Optional: Stop observing once animated
            // observer.unobserve(entry.target); 
          }
        });
      },
      { threshold: 0.1 } // Triggers when 10% of the item is visible
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main>
      <section className="hero" style={{ height: '100vh', minHeight: '700px', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', backgroundColor: '#000' }}>
        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" alt="Modern Architecture Exterior" className="hero-image" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, opacity: 0.6 }} />
        <div className="container">
          <div className="hero-content animate-on-scroll" style={{ position: 'relative', zIndex: 1, color: '#FFFFFF', maxWidth: '900px' }}>
            <h1 style={{ color: '#FFFFFF' }}>Designing Spaces That Breathe.</h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '1.25rem', maxWidth: '600px' }}>We balance rigorous structural logic with material warmth to deliver a polished presence that elevates the human experience.</p>
            <div style={{ marginTop: '2rem' }}>
              <Link href="/portfolio" className="btn">View Portfolio</Link>
              <Link href="/about" className="btn btn-outline" style={{ marginLeft: '1rem', color: '#fff', borderColor: '#fff' }}>Our Studio</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container grid-2-asymmetric">
          <div className="animate-on-scroll">
            <h2 style={{ marginBottom: '2rem' }}>A contemporary approach to spatial expression.</h2>
            <p>Our philosophy is grounded in the careful orchestration of light, mass, and negative space. We believe that architecture must respond directly to its environmental context, utilizing soft neutral tones and grid-based layouts to create environments of profound calm.</p>
            <Link href="/about" className="btn" style={{ marginTop: '1rem' }}>Discover Our Story</Link>
          </div>
          <div className="animate-on-scroll delay-1">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" alt="Architectural Detail" style={{ marginTop: '10px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)' }} />
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="animate-on-scroll" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
            <h2>Selected Works</h2>
            <Link href="/portfolio" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, borderBottom: '1px solid currentColor', paddingBottom: '4px' }}>View All Projects</Link>
          </div>

          <div className="grid-2">
            <Link href="/portfolio/project-detail" className="portfolio-item animate-on-scroll">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80" alt="The Glass Pavilion" className="portfolio-image" />
              <div className="portfolio-overlay">
                <h3>The Glass Pavilion</h3>
                <p>Residential / 2025</p>
              </div>
            </Link>

            <Link href="/portfolio/project-detail" className="portfolio-item animate-on-scroll delay-1" style={{ transform: 'translateY(40px)' }}>
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" alt="Oakhaven Estate" className="portfolio-image" />
              <div className="portfolio-overlay">
                <h3>Oakhaven Estate</h3>
                <p>Interior Architecture / 2024</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}