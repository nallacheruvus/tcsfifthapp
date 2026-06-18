import React, { useState } from 'react';

// Sample inventory data
const INSTRUMENTS = [
  { id: 121, name: 'Sitar', price: 299, category: 'Strings' },
  { id: 122, name: 'Tabla', price: 450, category: 'Percussion' },
  { id: 123, name: 'Violin', price: 120, category: 'Strings' },
    { id: 124, name: 'Dholak', price: 599, category: 'Percussion' },
    { id: 125, name: 'Tanpura', price: 299, category: 'Strings' },
    { id: 126, name: 'Dilruba', price: 199, category: 'Strings' },
    { id: 127, name: 'Sarangi', price: 299, category: 'Strings' },
    { id: 128, name: 'Guitar', price: 239, category: 'Strings' },
    { id: 129, name: 'Ravan Veena', price: 800, category: 'Strings' },
  { id: 130, name: 'Sruthi Box', price: 509, category: 'Audio' },
];

function MApp() {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1>🎸 Satish Music Shopper</h1>
        <p>No Of Items in Cart: <strong>{totalItems}</strong> | Total: <strong>${totalPrice}</strong></p>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <section>
          <h2>Instrument Ensemble</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            {INSTRUMENTS.map((product) => (
              <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
                <h3>{product.name}</h3>
                <p style={{ color: '#666' }}>Category: {product.category}</p>
                <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${product.price}</p>
                <button 
                  onClick={() => addToCart(product)}
                  style={{ backgroundColor: '#0070f3', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px', height: 'fit-content' }}>
          <h2>Shopping Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {cart.map((item) => (
                  <li key={item.id} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px dashed #ccc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                      <span>{item.name}</span>
                      <span>${item.price * item.quantity}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#555', marginTop: '5px' }}>
                      <span>Qty: {item.quantity}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <h3 style={{ marginTop: '20px', borderTop: '2px solid #ccc', paddingTop: '10px' }}>
                Total: ${totalPrice}
              </h3>
              <button 
                onClick={() => alert('Checkout feature coming soon!')}
                style={{ width: '100%', backgroundColor: '#222', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default MApp;