export default function Contact() {
  return (
    <main style={{ paddingTop: '120px' }}>
      <section className="container grid-2">
        <div className="animate-on-scroll">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Let's build the future together.</h1>

          <div style={{ marginTop: '3rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Manath Enclave</h3>
            <p style={{ marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
              Seaport - Airport Rd<br />Thrikkakara, Kochi <br /> 682030
            </p>
            <a href="https://maps.app.goo.gl/LoxtdPQ6bE6FQGFA9" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="animate-on-scroll delay-1">
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" required />
            </div>
            <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Submit Inquiry</button>
          </form>
        </div>
      </section>

      <section className="container animate-on-scroll map-container" style={{ marginBottom: 'var(--space-xl)' }}>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5448.319980581053!2d76.33784311180199!3d10.022689972600169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080db1c886b75b%3A0x5385a7683edaae07!2sAtmosphere%20Design%20Lab!5e1!3m2!1sen!2sus!4v1782373960920!5m2!1sen!2sus"></iframe>
      </section>
    </main>
  );
}