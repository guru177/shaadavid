import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <footer style={{ padding: '4rem 0', background: 'var(--accent)', marginTop: '5rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontWeight: 'bold', letterSpacing: '2px', marginBottom: '1rem' }}>SHAA DAVID</p>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>© 2026 Shaa David. All Rights Reserved.</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;
