import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <h1 className="hero-title">
          Impulsa tu proyecto con <span className="hero-highlight">Argentina Soft</span>
        </h1>
        <p className="hero-subtitle">
          Licencias de software originales, cursos especializados y servicios remotos de primer nivel.
        </p>
        <div className="hero-buttons">
          <a href="#catalogo" className="btn btn-primary">Ver Catálogo</a>
          <a href="#servicios" className="btn btn-outline">Nuestros Servicios</a>
        </div>
      </div>
    </section>
  );
};
