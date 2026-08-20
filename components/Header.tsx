"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  const toggleMenu = () => {
    const open = !menuOpen;
    setMenuOpen(open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <Link href="/" className="logo">
          <img src="/logo.png" alt="Kamat Realty" style={{ height: '36px', width: 'auto' }} />
        </Link>
        <nav className="main-nav">
          <Link href="/#projects" className={pathname === '/' ? 'active' : ''}>Projects</Link>
          <Link href="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <div className="header-right">
          <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} aria-label="Toggle menu" onClick={toggleMenu}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li><Link href="/#projects" onClick={toggleMenu}>Projects</Link></li>
          <li><Link href="/about" onClick={toggleMenu}>About</Link></li>
          <li><Link href="#contact" onClick={toggleMenu}>Contact</Link></li>
        </ul>
        <div className="mobile-nav-foot">
          <span>+91 8767030983</span>
          <span>sales@kamatrealty.com</span>
          <span>Panaji, Goa – 403001</span>
        </div>
      </nav>
    </>
  );
}
