import React from 'react';

const SobreNos = () => {
  return (
    <div className="container">
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{ fontSize: '3rem' }}>❤️</span>
          <h1 style={{ color: '#dc143c', marginTop: '10px' }}>Sobre o Coração Generoso</h1>
        </div>
        
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
          <p style={{ marginBottom: '20px' }}>
            O <strong>Coração Generoso</strong> é mais do que um sistema de gerenciamento - é uma plataforma 
            dedicada a transformar vidas através da organização e eficiência em projetos sociais.
          </p>
          
          <h3 style={{ color: '#dc143c', marginBottom: '15px', marginTop: '30px' }}>Nossa Missão</h3>
          <p style={{ marginBottom: '20px' }}>
            Facilitar o gerenciamento de projetos sociais, conectando pessoas generosas e organizações 
            que desejam fazer a diferença no mundo, proporcionando ferramentas eficazes para maximizar 
            o impacto positivo na sociedade.
          </p>
          
          <h3 style={{ color: '#dc143c', marginBottom: '15px', marginTop: '30px' }}>Nossos Valores</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px',
            marginTop: '20px'
          }}>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🤝</div>
              <h4 style={{ color: '#dc143c' }}>Solidariedade</h4>
              <p>Acreditamos no poder da união</p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎯</div>
              <h4 style={{ color: '#dc143c' }}>Eficiência</h4>
              <p>Maximizamos cada recurso disponível</p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🌟</div>
              <h4 style={{ color: '#dc143c' }}>Transparência</h4>
              <p>Clareza em todas as ações</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SobreNos;