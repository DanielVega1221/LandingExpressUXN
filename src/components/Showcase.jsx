import './Showcase.css';

export default function Showcase() {
  const methodology = [
    {
      number: "01",
      title: "Análisis",
      description: "Evaluamos necesidades, objetivos y recursos disponibles para definir el alcance.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
      )
    },
    {
      number: "02",
      title: "Estrategia",
      description: "Diseñamos un plan de acción detallado con tiempos, entregables y responsables.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      )
    },
    {
      number: "03",
      title: "Desarrollo",
      description: "Ejecutamos el plan con revisiones periódicas y ajustes según sea necesario.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="6" width="20" height="12" rx="2"/>
          <path d="M6 12h4"/>
          <path d="M14 12h.01"/>
          <path d="M18 12h.01"/>
        </svg>
      )
    },
    {
      number: "04",
      title: "Entrega",
      description: "Finalizamos con documentación completa, capacitación y garantía de soporte.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
          <path d="m3.3 7 8.7 5 8.7-5"/>
          <path d="M12 22V12"/>
        </svg>
      )
    }
  ];

  return (
    <section className="showcase" id="showcase">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="section-header__label">METODOLOGÍA</div>
          <h2 className="section-header__title">Cómo Trabajamos</h2>
          <p className="showcase__subtitle">
            Un proceso estructurado en 4 fases que garantiza transparencia, 
            eficiencia y resultados exitosos en cada proyecto.
          </p>
        </div>

        <div className="showcase__content">
          {/* Left Side - Methodology Steps */}
          <div className="showcase__steps">
            {methodology.map((step, index) => (
              <div key={index} className="showcase__step-wrapper">
                <div 
                  className="showcase__step-card"
                  style={{ '--delay': `${index * 0.1}s` }}
                >
                  <div className="showcase__step-number">{step.number}</div>
                  <div className="showcase__step-icon">{step.icon}</div>
                  <div className="showcase__step-content">
                    <h3 className="showcase__step-title">{step.title}</h3>
                    <p className="showcase__step-description">{step.description}</p>
                  </div>
                </div>
                {index < methodology.length - 1 && (
                  <div className="showcase__arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M19 12l-7 7-7-7"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Content */}
          <div className="showcase__info">
            <div className="showcase__info-card">
              <h3 className="showcase__info-title">Nuestro Compromiso con la Excelencia</h3>
              <p className="showcase__info-text">
                Cada proyecto que desarrollamos sigue una metodología probada que combina 
                las mejores prácticas de la industria con un enfoque personalizado para 
                cada cliente.
              </p>
              <p className="showcase__info-text">
                Nuestro proceso no es rígido: nos adaptamos a las necesidades específicas 
                de tu negocio, manteniendo siempre la comunicación transparente y los 
                objetivos claros en cada etapa.
              </p>
              
              <div className="showcase__info-stats">
                <div className="showcase__info-stat">
                  <div className="showcase__info-stat-number">98%</div>
                  <div className="showcase__info-stat-label">Satisfacción del Cliente</div>
                </div>
                <div className="showcase__info-stat">
                  <div className="showcase__info-stat-number">500+</div>
                  <div className="showcase__info-stat-label">Proyectos Completados</div>
                </div>
              </div>

              <ul className="showcase__info-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Metodología ágil y flexible</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Comunicación constante y transparente</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Entregables en tiempo y forma</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Garantía de calidad en cada fase</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
