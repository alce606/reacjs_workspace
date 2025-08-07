import React, { useState } from 'react';

const Suporte = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{ fontSize: '3rem' }}>🆘</span>
          <h1 style={{ color: '#dc143c', marginTop: '10px' }}>Suporte - Coração Generoso</h1>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Estamos aqui para ajudar você! Entre em contato conosco.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '40px' 
        }}>
          <div>
            <h3 style={{ color: '#dc143c', marginBottom: '20px' }}>Formas de Contato</h3>
            
            <div style={{ marginBottom: '20px', padding: '15px', background: '#fff0f0', borderRadius: '8px' }}>
              <h4 style={{ color: '#dc143c', marginBottom: '10px' }}>📧 Email</h4>
              <p>suporte@coracaogeneroso.com.br</p>
            </div>
            
            <div style={{ marginBottom: '20px', padding: '15px', background: '#fff0f0', borderRadius: '8px' }}>
              <h4 style={{ color: '#dc143c', marginBottom: '10px' }}>📱 WhatsApp</h4>
              <p>(11) 99999-9999</p>
            </div>
            
            <div style={{ marginBottom: '20px', padding: '15px', background: '#fff0f0', borderRadius: '8px' }}>
              <h4 style={{ color: '#dc143c', marginBottom: '10px' }}>🕒 Horário de Atendimento</h4>
              <p>Segunda a Sexta: 8h às 18h<br />Sábado: 8h às 12h</p>
            </div>
          </div>

          <div>
            <h3 style={{ color: '#dc143c', marginBottom: '20px' }}>Envie sua Mensagem</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nome Completo</label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Assunto</label>
                <input
                  type="text"
                  name="assunto"
                  value={formData.assunto}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Mensagem</label>
                <textarea
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows="5"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px',
                    resize: 'vertical'
                  }}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suporte;