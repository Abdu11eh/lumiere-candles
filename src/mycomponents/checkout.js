import './checkout.css';

function Checkout({ cart, onBack, removeFromCart }) {

  const parsePrice = (price) => {
    if (!price) return 0;
    const num = parseFloat(String(price).replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  const total = cart.reduce((sum, item) => {
    return sum + parsePrice(item.price) * item.qty;
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your order! 🕯️ We will be in touch soon.');
  };

  return (
    <section className="lc-checkout">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">

            <button className="lc-back-btn" onClick={onBack}>
              ← Back to shop
            </button>

            <p className="lc-checkout-eyebrow">Checkout</p>
            <h2 className="lc-checkout-heading">Your <em>Order</em></h2>
            <div className="lc-divider"></div>

            <div className="row g-5 mt-2">

              <div className="col-lg-6">
                <p className="lc-section-label">Order summary</p>
                <div className="lc-order-list">
                  {cart.map((item) => (
                    <div className="lc-order-item" key={item.id}>
                      <div>
                        <p className="lc-order-name">{item.name}</p>
                        <p className="lc-order-size">{item.size}</p>
                      </div>
                      <div className="lc-order-right">
                        <p className="lc-order-qty">x{item.qty}</p>
                        <p className="lc-order-price">
                          PKR {(parsePrice(item.price) * item.qty).toFixed(2)}
                        </p>
                        <button
                          className="lc-order-remove"
                          onClick={() => removeFromCart(item.id)}
                          title="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {cart.length === 0 && (
                  <p className="lc-empty-cart">Your cart is empty.</p>
                )}

                <div className="lc-order-total">
                  <span>Total</span>
                  <span>PKR  {total.toFixed(2)}</span>
                </div>
              </div>

              <div className="col-lg-6">
                <p className="lc-section-label">Shipping details</p>
                <form onSubmit={handleSubmit} className="lc-form">
                  <div className="row g-3">
                    <div className="col-6">
                      <input type="text" className="lc-input" placeholder="First name" required />
                    </div>
                    <div className="col-6">
                      <input type="text" className="lc-input" placeholder="Last name" required />
                    </div>
                    <div className="col-12">
                      <input type="email" className="lc-input" placeholder="Email address" required />
                    </div>
                    <div className="col-12">
                      <input type="text" className="lc-input" placeholder="Street address" required />
                    </div>
                    <div className="col-6">
                      <input type="text" className="lc-input" placeholder="City" required />
                    </div>
                    <div className="col-6">
                      <input type="text" className="lc-input" placeholder="Postal code" required />
                    </div>
                    <div className="col-12">
                      <input type="text" className="lc-input" placeholder="Country" required />
                    </div>
                  </div>

                  <p className="lc-section-label mt-4">Payment</p>
                  <div className="row g-3">
                    <div className="col-12">
                      <input
                        type="text"
                        className="lc-input"
                        placeholder="Card number"
                        maxLength="19"
                        required
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, '')
                            .replace(/(.{4})/g, '$1 ')
                            .trim();
                          e.target.value = value;
                        }}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        className="lc-input"
                        placeholder="MM / YY"
                        maxLength="7"
                        required
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '');
                          if (value.length >= 3) {
                            value = value.slice(0, 2) + ' / ' + value.slice(2, 4);
                          }
                          e.target.value = value;
                        }}
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        className="lc-input"
                        placeholder="CVV"
                        maxLength="3"
                        required
                        onChange={(e) => {
                          e.target.value = e.target.value.replace(/\D/g, '');
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="lc-submit-btn mt-4"
                    disabled={cart.length === 0}
                  >
                    {cart.length === 0 ? 'Cart is empty' : `Place order · PKR ${total.toFixed(2)}`}
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;