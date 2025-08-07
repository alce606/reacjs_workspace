import React from 'react';

const Home = () => {
  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>❤️</div>
        <h1 style={{ color: '#dc143c', marginBottom: '20px' }}>Bem-vindo ao Coração Generoso</h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '30px' }}>
          Sistema de Gerenciamento para fazer a diferença na vida das pessoas
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px',
          marginTop: '40px'
        }}>
          <div className="card" style={{ background: '#fff0f0' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '15px' }}>📊 Gerenciamento</h3>
            <p>Controle total das atividades e recursos do projeto</p>
          </div>
          
          <div className="card" style={{ background: '#fff0f0' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '15px' }}>🤝 Colaboração</h3>
            <p>Trabalhe em equipe para maximizar o impacto social</p>
          </div>
          
          <div className="card" style={{ background: '#fff0f0' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '15px' }}>📈 Resultados</h3>
            <p>Acompanhe o progresso e os resultados alcançados</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;