import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <div className="logo" style={{ marginBottom: '1rem' }}>
            <img
              src="arch3.png"
              alt="Atmosphere Design Lab"
              draggable="false"
            /></div>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '300px' }}>A premium architecture and interior design studio dedicated to space, balance, and material expression.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/about">Firm Profile</Link></li>
            <li><Link href="/services">Expertise</Link></li>
            <li><Link href="/portfolio">Selected Works</Link></li>
            <li><Link href="#">Journal</Link></li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="#">Instagram</Link></li>
            <li><Link href="#">LinkedIn</Link></li>
            <li><Link href="#">Pinterest</Link></li>
          </ul>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          <span>&copy; 2026 atmosphere Architecture. All Rights Reserved.</span>
          <span>Privacy Policy &nbsp;|&nbsp; Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}