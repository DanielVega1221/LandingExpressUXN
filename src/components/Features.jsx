import './Features.css';

export default function Features() {
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      ),
      title: "Soluciones Integrales",
      description: "Ofrecemos servicios completos adaptados a las necesidades específicas de tu negocio. Desde consultoría hasta implementación.",
      highlight: false
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: "Equipo Experto",
      description: "Profesionales altamente calificados con años de experiencia en el sector. Tu éxito es nuestra prioridad.",
      highlight: false
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
      ),
      title: "Resultados Medibles",
      description: "Estrategias basadas en datos con métricas claras. Monitoreamos el progreso y optimizamos continuamente.",
      highlight: false
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      ),
      title: "Confianza y Seguridad",
      description: "Trabajamos con los más altos estándares de calidad y seguridad. Tu información siempre protegida.",
      highlight: false
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-header__label">NUESTROS SERVICIOS</div>
          <h2 className="section-header__title">Por Qué Elegirnos</h2>
        </div>

        <div className="features__grid">
          {features.map((feature, index) => (
            <article 
              key={index} 
              className={`feature-card ${feature.highlight ? 'feature-card--highlight' : ''}`}
            >
              <div className="feature-card__icon">
                {feature.icon}
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
              <div className="feature-card__accent"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
