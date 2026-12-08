import { useState, useEffect } from 'react';
import { RESUME_URL } from '../data/links';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Traction', href: '#recognition' },
    { label: 'Projects', href: '#projects' },
    { label: 'Open Source', href: '#opensource' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          <span className="grad-text">AS</span>
        </a>
        <div className="nav-links">
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
          ))}
          {RESUME_URL && (
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="nav-link">Resume ↗</a>
          )}
          <a
            href="mailto:shekharayush56@gmail.com"
            className="nav-cta"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
