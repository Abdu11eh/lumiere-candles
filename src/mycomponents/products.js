import './products.css';

function Products({ addToCart, removeFromCart, cart }) {
  const candles = [
    { id: 1, name: "Velvet Noir", scent: "Dark oud, black amber & a whisper of smoked vanilla", price: " PKR 3400", size: "200g · 45hr burn" },
    { id: 2, name: "Blanc Doux", scent: "Fresh cotton, white musk & soft sandalwood", price: "PKR 2900", size: "200g · 45hr burn" },
    { id: 3, name: "Rose Dorée", scent: "Damascan rose, golden honey & warm cedar", price: "PKR 3200", size: "200g · 45hr burn" },
    { id: 4, name: "Forêt Calme", scent: "Pine needle, earthy moss & cool eucalyptus", price: "PKR 900", size: "200g · 45hr burn" },
    { id: 5, name: "Ambre Soir", scent: "Warm amber, cardamom & a touch of aged leather", price: "PKR 3400", size: "200g · 45hr burn" },
    { id: 6, name: "Pluie de Minuit", scent: "Petrichor, sea salt & cool bergamot", price: "PKR 3000", size: "200g · 45hr burn" },
  ];

  const getQty = (id) => {
    const item = cart.find((c) => c.id === id);
    return item ? item.qty : 0;
  };

  return (
    <section id="collection" className="lc-products">
      <div className="container">
        <div className="text-center mb-5">
          <p className="lc-products-eyebrow">Our collection</p>
          <h2 className="lc-products-heading">Featured <em>Candles</em></h2>
          <div className="lc-divider"></div>
        </div>
        <div className="row g-4">
          {candles.map((candle) => (
            <div className="col-lg-4 col-md-6" key={candle.id}>
              <div className="lc-card">
                <div className="lc-card-icon">
                  <svg width="32" height="52" viewBox="0 0 32 52" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="16" cy="9" rx="5" ry="7" fill="#c9a96e" opacity="0.9"/>
                    <ellipse cx="16" cy="11" rx="3" ry="4" fill="#f5e6a3" opacity="0.8"/>
                    <line x1="16" y1="16" x2="16" y2="21" stroke="#c9a96e" strokeWidth="1" opacity="0.6"/>
                    <rect x="6" y="21" width="20" height="28" rx="2" fill="#3d2e10"/>
                    <rect x="8" y="23" width="4" height="24" rx="1" fill="#5a4420" opacity="0.4"/>
                    <rect x="6" y="21" width="20" height="3" rx="1" fill="#c9a96e" opacity="0.3"/>
                  </svg>
                </div>
                <div className="lc-card-body">
                  <p className="lc-card-name">{candle.name}</p>
                  <p className="lc-card-scent">{candle.scent}</p>
                  <p className="lc-card-size">{candle.size}</p>
                  <div className="lc-card-footer">
                    <span className="lc-card-price">{candle.price}</span>
                    {getQty(candle.id) === 0 ? (
                      <button
                        className="lc-card-btn"
                        onClick={() => addToCart(candle)}
                      >
                        Add to cart
                      </button>
                    ) : (
                      <div className="lc-qty-control">
                        <button onClick={() => removeFromCart(candle.id)}>−</button>
                        <span>{getQty(candle.id)}</span>
                        <button onClick={() => addToCart(candle)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;