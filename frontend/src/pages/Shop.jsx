import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api';
import useStore from '../store/useStore';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    api.get('/products').then((res) => setProducts(res.data));
    api.get('/categories').then((res) => setCategories(res.data));
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category.slug === selectedCategory);

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '2rem' }}>SHOP ALL</h1>
        
        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', overflowX: 'auto', paddingBottom: '1rem' }}>
          <button 
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              background: selectedCategory === 'all' ? 'var(--foreground)' : 'var(--accent)',
              color: selectedCategory === 'all' ? 'var(--background)' : 'var(--foreground)',
              fontWeight: 500,
              fontSize: '0.9rem',
              transition: 'var(--transition)'
            }}
          >
            ALL
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '20px',
                background: selectedCategory === cat.slug ? 'var(--foreground)' : 'var(--accent)',
                color: selectedCategory === cat.slug ? 'var(--background)' : 'var(--foreground)',
                fontWeight: 500,
                fontSize: '0.9rem',
                whiteSpace: 'nowrap',
                transition: 'var(--transition)'
              }}
            >
              {cat.name.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2.5rem' 
        }}>
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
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
                    left: '1rem',
                    right: '1rem',
                    background: 'white',
                    padding: '0.8rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    opacity: 0.9
                  }}
                >
                  ADD TO CART
                </button>
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{product.name}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{product.category.name}</p>
              <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>${product.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
