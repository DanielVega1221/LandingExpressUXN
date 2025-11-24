import './Stats.css';

export default function Stats() {
  const stats = [
    { value: "500+", label: "Proyectos Completados", width: "100%" },
    { value: "98%", label: "Satisfacción del Cliente", width: "98%" },
    { value: "10+", label: "Años de Experiencia", width: "85%" },
    { value: "50+", label: "Clientes Activos", width: "75%" }
  ];

  return (
    <section className="stats" id="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__label">{stat.label}</div>
              <div className="stat-card__bar" style={{ '--width': stat.width }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
