import './AboutUs.css';

export default function AboutUs() {
  const values = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      ),
      title: 'Innovación',
      description: 'Buscamos constantemente nuevas formas de superar expectativas y crear soluciones únicas.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
      title: 'Excelencia',
      description: 'Nos comprometemos con la calidad en cada detalle, cumpliendo los más altos estándares.'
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
      title: 'Colaboración',
      description: 'Trabajamos en equipo con nuestros clientes para lograr objetivos compartidos.'
    }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__wrapper">
          {/* Left: Content */}
          <div className="about__content">
            <div className="section-header">
              <div className="section-header__label">SOBRE NOSOTROS</div>
              <h2 className="section-header__title">
                Transformamos Ideas en Realidad
              </h2>
            </div>

            <div className="about__text">
              <p>
                Somos un equipo de profesionales apasionados por crear soluciones
                innovadoras que impulsan el crecimiento de nuestros clientes. Con años
                de experiencia en el mercado, hemos desarrollado una metodología
                probada que garantiza resultados excepcionales.
              </p>
              <p>
                Nuestra misión es ser el socio estratégico que tu empresa necesita
                para alcanzar sus objetivos. Combinamos creatividad, tecnología y
                estrategia para entregar proyectos que generan impacto real.
              </p>
            </div>

            <div className="about__cta">
              <a href="#showcase" className="btn btn--primary">Nuestra Metodología</a>
              <a href="#cta" className="btn btn--ghost">Contáctanos</a>
            </div>
          </div>

          {/* Right: Values */}
          <div className="about__values">
            <h3 className="about__values-title">Nuestros Valores</h3>
            
            <div className="about__values-grid">
              {values.map((value, index) => (
                <div key={index} className="about__value-card">
                  <div className="about__value-icon">{value.icon}</div>
                  <h4 className="about__value-title">{value.title}</h4>
                  <p className="about__value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
