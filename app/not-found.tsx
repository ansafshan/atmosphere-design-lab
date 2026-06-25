import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingTop: '80px', minHeight: '100vh' }}>
      <div className="container animate-on-scroll">
        <h1 style={{ fontSize: 'clamp(6rem, 15vw, 12rem)', color: 'var(--color-accent)', marginBottom: 0 }}>404</h1>
        <h2>Space Not Found</h2>
        <Link href="/" className="btn" style={{ marginTop: '2rem' }}>Return to Home</Link>
      </div>
    </main>
  );
}