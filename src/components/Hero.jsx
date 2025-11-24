import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
        <div className="hero__background">
          <div className="hero__grid"></div>
          <div className="hero__glow hero__glow--1"></div>
          <div className="hero__glow hero__glow--2"></div>
        </div>

        <div className="hero__container">
        <div className="hero__content">
          {/* Badges */}
          <div className="hero__badges">
            <div className="hero__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
              <span>+500 Proyectos</span>
            </div>
            <div className="hero__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span>98% Satisfacción</span>
            </div>
          </div>

          <div className="hero__label">SOLUCIONES EMPRESARIALES INTEGRALES</div>
          
          <h1 className="hero__title">
            Impulsamos el <span className="hero__title-highlight">Crecimiento Digital</span> de tu Empresa
          </h1>
          
          <p className="hero__description">
            Desarrollamos estrategias personalizadas y soluciones tecnológicas innovadoras 
            para empresas que buscan destacar en el mercado digital. Desde consultoría 
            estratégica hasta implementación completa, transformamos ideas en resultados 
            medibles con metodologías ágiles y tecnología de vanguardia.
          </p>

          <div className="hero__features">
            <div className="hero__feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Resultados garantizados en 90 días</span>
            </div>
            <div className="hero__feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Equipo experto con +10 años de experiencia</span>
            </div>
            <div className="hero__feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Soporte técnico 24/7 para tu tranquilidad</span>
            </div>
          </div>
          
          <div className="hero__actions">
            <a href="#cta" className="btn btn--primary">
              <span>Comenzar Ahora</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a href="#about" className="btn btn--ghost">Conocer Más</a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-card hero__visual-card--1">
            <div className="hero__visual-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <div className="hero__visual-text">
              <div className="hero__visual-label">ROI Promedio</div>
              <div className="hero__visual-value">+250%</div>
            </div>
          </div>

          <div className="hero__visual-card hero__visual-card--2">
            <div className="hero__visual-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="hero__visual-text">
              <div className="hero__visual-label">Tiempo de Entrega</div>
              <div className="hero__visual-value">30 días</div>
            </div>
          </div>

          <div className="hero__visual-card hero__visual-card--3">
            <div className="hero__visual-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className="hero__visual-text">
              <div className="hero__visual-label">Clientes Activos</div>
              <div className="hero__visual-value">200+</div>
            </div>
          </div>

          <div className="hero__visual-shape hero__visual-shape--1"></div>
          <div className="hero__visual-shape hero__visual-shape--2"></div>
        </div>
      </div>
    </section>
  );
}
