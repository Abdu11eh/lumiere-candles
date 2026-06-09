import './whychooseus.css';

function WhyChooseUs() {
  const reasons = [
    {
      id: 1,
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="#c9a96e" strokeWidth="1" fill="none"/>
          <ellipse cx="20" cy="14" rx="5" ry="7" fill="#c9a96e" opacity="0.9"/>
          <ellipse cx="20" cy="16" rx="3" ry="4" fill="#f5e6a3" opacity="0.8"/>
          <rect x="14" y="21" width="12" height="14" rx="2" fill="#3d2e10"/>
          <rect x="14" y="21" width="12" height="3" rx="1" fill="#c9a96e" opacity="0.4"/>
        </svg>
      ),
      title: "100% Natural Ingredients",
      text: "Every candle is made with pure soy wax, cotton wicks, and skin-safe fragrance oils. Nothing synthetic, nothing harmful."
    },
    {
      id: 2,
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="#c9a96e" strokeWidth="1" fill="none"/>
          <circle cx="20" cy="20" r="10" stroke="#c9a96e" strokeWidth="1" fill="none" opacity="0.4"/>
          <line x1="20" y1="20" x2="20" y2="12" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="20" y1="20" x2="26" y2="20" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="20" cy="20" r="1.5" fill="#c9a96e"/>
        </svg>
      ),
      title: "45+ Hour Burn Time",
      text: "Our slow-burning soy wax formula means you get more hours of warmth and fragrance from every single candle."
    },
    {
      id: 3,
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="#c9a96e" strokeWidth="1" fill="none"/>
          <path d="M20 10 C14 14 12 18 14 22 C16 26 20 27 20 30 C20 27 24 26 26 22 C28 18 26 14 20 10Z" fill="#c9a96e" opacity="0.7"/>
          <path d="M20 16 C18 18 17 20 18 22 C19 24 20 24.5 20 26 C20 24.5 21 24 22 22 C23 20 22 18 20 16Z" fill="#f5e6a3" opacity="0.8"/>
        </svg>
      ),
      title: "Eco-Friendly Packaging",
      text: "Our boxes are made from recycled kraft paper and printed with soy-based ink. Beautiful on the outside, kind to the planet."
    },
    {
      id: 4,
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="#c9a96e" strokeWidth="1" fill="none"/>
          <path d="M20 13 L22.5 18 L28 18.5 L24 22.5 L25.5 28 L20 25 L14.5 28 L16 22.5 L12 18.5 L17.5 18 Z" fill="#c9a96e" opacity="0.85"/>
        </svg>
      ),
      title: "Small Batch Quality",
      text: "We never mass-produce. Every candle is poured in small batches so each one gets the attention and care it deserves."
    },
  ];

  return (
    <section id="whyus" className="lc-why">
      <div className="container">
        <div className="text-center mb-5">
          <p className="lc-why-eyebrow">Why Lumière</p>
          <h2 className="lc-why-heading">Crafted with <em>Purpose</em></h2>
          <div className="lc-divider"></div>
        </div>
        <div className="row g-4 justify-content-center">
          {reasons.map((reason) => (
            <div className="col-lg-3 col-md-6" key={reason.id}>
              <div className="lc-why-card">
                <div className="lc-why-icon">{reason.icon}</div>
                <p className="lc-why-title">{reason.title}</p>
                <p className="lc-why-text">{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;