'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [transform, setTransform] = useState('translateY(0)');
  const [lastScroll, setLastScroll] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      
      // Prevent header from hiding if the mobile menu is currently open
      if (currentScroll > lastScroll && currentScroll > 100 && !isMobileMenuOpen) {
        setTransform('translateY(-100%)');
      } else {
        setTransform('translateY(0)');
      }
      setLastScroll(currentScroll <= 0 ? 0 : currentScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll, isMobileMenuOpen]);

  // Automatically close mobile menu when the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header" style={{ transform }}>
      <div className="container nav-container">
        <div className="logo">
          <Link href="/">
            <img
              src="arch2.png"
              alt="Atmosphere Design Lab"
              draggable="false"
            />
          </Link>
        </div>
        
        {/* Hamburger Icon */}
        <button 
          className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Links */}
        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li>
              <Link href="/" className={pathname === '/' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={pathname === '/about' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
                Firm
              </Link>
            </li>
            <li>
              <Link href="/services" className={pathname === '/services' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className={pathname.includes('/portfolio') ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/contact" className={pathname === '/contact' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}