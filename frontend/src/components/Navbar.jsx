import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import useStore from '../store/useStore';

const Navbar = () => {
  const cart = useStore((state) => state.cart);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="glass-header">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <button className="mobile-menu" style={{ display: 'none' }}>
            <Menu size={24} />
          </button>
          <Link to="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px' }}>
            SHAA DAVID
          </Link>
          <nav style={{ display: 'flex', gap: '1.5rem', marginLeft: '2rem' }}>
            <Link to="/shop" style={{ fontWeight: 500, fontSize: '0.9rem' }}>SHOP</Link>
            <Link to="/collections" style={{ fontWeight: 500, fontSize: '0.9rem' }}>COLLECTIONS</Link>
            <Link to="/about" style={{ fontWeight: 500, fontSize: '0.9rem' }}>ABOUT</Link>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button><Search size={20} /></button>
          <Link to="/login"><User size={20} /></Link>
          <Link to="/cart" style={{ position: 'relative' }}>
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: 'var(--primary)',
                color: 'white',
                fontSize: '0.7rem',
                padding: '2px 6px',
                borderRadius: '50%',
                fontWeight: 'bold'
              }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
