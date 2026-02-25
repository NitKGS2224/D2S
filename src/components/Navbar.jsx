import React, { useEffect, useState, useRef } from 'react';
import './Navbar.css';

const LINKS = [
  { label: 'Home',    href: '#hero' },
  { label: 'About',   href: '#mission' },
  { label: 'R&D',     href: '#services' },
  { label: 'Team',    href: '#team' },
  { label: 'News',    href: '#news' },
  { label: 'Careers', href: '#careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else       document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Logo */}
        <a href="#hero" className="nav-logo">
          <span className="logo-d2s">D2S</span>
          <span className="logo-lab">LAB</span>
        </a>

        {/* Desktop links */}
        <ul className="nav-links-desktop">
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={active === label ? 'active' : ''}
                onClick={() => { setActive(label); setOpen(false); }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="nav-cta btn btn--primary">Contact Us</a>

        {/* Hamburger */}
        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav-drawer ${open ? 'open' : ''}`}>
        <ul>
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} onClick={() => { setActive(label); setOpen(false); }}>
                {label}
              </a>
            </li>
          ))}
          <li><a href="#contact" className="nav-cta-mobile" onClick={() => setOpen(false)}>Contact Us</a></li>
        </ul>
      </div>
    </nav>
  );
}
