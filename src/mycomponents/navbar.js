import { useState, useEffect } from 'react';
import './navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`lc-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="lc-nav-inner">

          <div className="lc-nav-brand" onClick={() => scrollTo('home')}>
            <p className="lc-nav-brand-name">Lumière</p>
            <p className="lc-nav-brand-sub">Candles</p>
          </div>

          <ul className={`lc-nav-links ${menuOpen ? 'open' : ''}`}>
            <li><button className="lc-nav-link" onClick={() => scrollTo('home')}>Home</button></li>
            <li><button className="lc-nav-link" onClick={() => scrollTo('about')}>About</button></li>
            <li><button className="lc-nav-link" onClick={() => scrollTo('collection')}>Collection</button></li>
            <li><button className="lc-nav-link" onClick={() => scrollTo('whyus')}>Why Us</button></li>
            <li><button className="lc-nav-link" onClick={() => scrollTo('contact')}>Contact</button></li>
          </ul>

          <button
            className={`lc-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;