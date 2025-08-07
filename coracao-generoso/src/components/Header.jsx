import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{
      background: 'white',
      padding: '15px 0',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    }}>
      <div className="container">
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            color: '#333'
          }}>
            <span className="heart-logo">❤️</span>
            <h1 style={{ color: '#dc143c', fontSize: '1.8rem' }}>Coração Generoso</h1>
          </Link>
          
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/sobre" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>
              Sobre Nós
            </Link>
            <Link to="/eventos" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>
              Eventos
            </Link>
            <Link to="/suporte" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>
              Suporte
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ marginRight: '10px' }}>
              Login
            </Link>
            <Link to="/cadastro" className="btn btn-primary">
              Cadastro
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;