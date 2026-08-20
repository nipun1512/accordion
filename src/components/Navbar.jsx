import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ padding: '10px 20px', background: '#333', color: '#fff', display: 'flex', gap: '20px' }}>
      <Link to="/" style={{ color: '#fff' }}>Home</Link>
      <Link to="accordion" style={{ color: '#fff' }}>Accordion</Link>
    </nav>
  );
};

export default Navbar;
