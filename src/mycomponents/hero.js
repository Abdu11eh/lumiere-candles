import './hero.css';

function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="lc-hero">

      <svg className="lc-candle lc-candle-left" viewBox="0 0 60 180" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="60" width="24" height="120" rx="2" fill="#3d2e10"/>
        <rect x="20" y="62" width="4" height="116" rx="1" fill="#5a4420" opacity="0.5"/>
        <line x1="30" y1="60" x2="30" y2="52" stroke="#8b6914" strokeWidth="1.5"/>
        <ellipse cx="30" cy="46" rx="5" ry="8" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="30" cy="44" rx="3" ry="5" fill="#fff5c0" opacity="0.8"/>
      </svg>

      <svg className="lc-candle lc-candle-right" viewBox="0 0 44 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="50" width="20" height="90" rx="2" fill="#3d2e10"/>
        <line x1="22" y1="50" x2="22" y2="43" stroke="#8b6914" strokeWidth="1.5"/>
        <ellipse cx="22" cy="38" rx="4" ry="6" fill="#f5c842" opacity="0.9"/>
        <ellipse cx="22" cy="36" rx="2.5" ry="4" fill="#fff5c0" opacity="0.8"/>
      </svg>

      <div className="lc-content">
        <p className="lc-eyebrow">Handcrafted luxury</p>
        <h1 className="lc-brand">
          Lumière<br />
          <em>Candles</em>
        </h1>
        <div className="lc-divider"></div>
        <p className="lc-tagline">
          Where every flame tells a story of warmth, memory, and quiet luxury.
        </p>
        <button className="lc-btn" onClick={() => scrollTo('collection')}>
          Shop Now
        </button>
      </div>

    </section>
  );
}

export default Hero;