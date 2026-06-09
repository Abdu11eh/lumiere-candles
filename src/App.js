import './App.css';
import { useState } from 'react';
import Navbar from "./mycomponents/navbar.js";
import Hero from "./mycomponents/hero.js";
import About from "./mycomponents/about.js";
import Products from "./mycomponents/products.js";
import WhyChooseUs from "./mycomponents/whychooseus.js";
import Footer from "./mycomponents/footer.js";
import Checkout from "./mycomponents/checkout.js";

function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (candle) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === candle.id);
      if (existing) {
        return prev.map((item) =>
          item.id === candle.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...candle, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing.qty === 1) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      );
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  if (showCheckout) {
    return (
      <Checkout
        cart={cart}
        onBack={() => setShowCheckout(false)}
        removeFromCart={removeFromCart}
      />
    );
  }

  return (
    <div>
      <Navbar />
      {totalItems > 0 && (
        <div className="lc-cart-bar">
          <span>{totalItems} item{totalItems > 1 ? 's' : ''} in cart</span>
          <button
            className="lc-cart-checkout"
            onClick={() => setShowCheckout(true)}
          >
            Checkout
          </button>
        </div>
      )}
      <Hero />
      <About />
      <Products addToCart={addToCart} removeFromCart={removeFromCart} cart={cart} />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}

export default App;