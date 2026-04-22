import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useStore();
  
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div style={{ paddingTop: '150px', textAlign: 'center', minHeight: '80vh' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '1rem' }}>YOUR CART IS EMPTY</h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="btn-primary">CONTINUE SHOPPING</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '2rem' }}>YOUR CART</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
          {/* Cart Items */}
          <div>
            {cart.map((item) => (
              <div key={item.id} style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                padding: '1.5rem 0', 
                borderBottom: '1px solid var(--border)' 
              }}>
                <img 
                  src={item.image_url} 
                  alt={item.name} 
                  style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.name}</h3>
                    <p style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{item.category?.name || 'Apparel'}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '4px' }}>
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        style={{ padding: '0.5rem' }}
                      >
                        <Minus size={16} />
                      </button>
                      <span style={{ padding: '0 1rem', fontWeight: 600 }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ padding: '0.5rem' }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ color: '#ff4444', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}
                    >
                      <Trash2 size={16} /> REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '2rem', fontWeight: 500 }}>
              <ArrowLeft size={18} /> CONTINUE SHOPPING
            </Link>
          </div>

          {/* Summary */}
          <div style={{ background: 'var(--accent)', padding: '2rem', borderRadius: '8px', height: 'fit-content' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>ORDER SUMMARY</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Shipping</span>
              <span style={{ color: 'green', fontWeight: 'bold' }}>FREE</span>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem' }}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
