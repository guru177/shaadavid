import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api';
import useStore from '../store/useStore';

const Home = () => {
  const [products, setProducts] = useState([]);
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    api.get('/products').then((res) => setProducts(res.data.slice(0, 4)));
  }, []);

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section style={{
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url("https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2000&auto=format&fit=crop") center/cover no-repeat',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '600px' }}
          >
            <h1 style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '4rem', 
              lineHeight: 1.1, 
              marginBottom: '1.5rem',
              color: 'var(--foreground)'
            }}>
              ELEVATE YOUR <span style={{ color: 'var(--primary)' }}>AESTHETIC</span>
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#666' }}>
              Minimalist streetwear designed for the modern individual. Quality meets comfort in every stitch.
            </p>
            <Link to="/shop" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              SHOP THE COLLECTION <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>FEATURED PIECES</h2>
            <Link to="/shop" style={{ borderBottom: '1px solid var(--primary)', paddingBottom: '2px', fontWeight: 500 }}>VIEW ALL</Link>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '2rem' 
          }}>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ 
                  aspectRatio: '3/4', 
                  background: 'var(--accent)', 
                  marginBottom: '1rem',
                  overflow: 'hidden',
                  borderRadius: '8px',
                  position: 'relative'
                }}>
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <button 
                    onClick={() => addToCart(product)}
                    style={{
                      position: 'absolute',
                      bottom: '1rem',
                      right: '1rem',
                      background: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                    }}
                  >
                    ADD TO CART
                  </button>
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{product.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>${product.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
