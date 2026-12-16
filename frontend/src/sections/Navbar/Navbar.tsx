
import { useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#works'},
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container" aria-label="Main navigation">

        <a
          href="#home"
          className="navbar-brand"
          aria-label="VK home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-logo">VK</span>
          <span className="brand-name">REALVK30</span>
        </a>

        <div className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="navbar-cta"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>

        <div
          id="mobile-navigation"
          className={`navbar-mobile ${menuOpen ? 'is-open' : ''}`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

      </nav>
    </header>
  );
}
