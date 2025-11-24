import './Testimonials.css';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Trabajar con este equipo ha sido una experiencia excepcional. Entregaron resultados por encima de nuestras expectativas y en tiempo récord.",
      avatar: "MR",
      name: "María Rodríguez",
      role: "CEO @ Innovatech Solutions"
    },
    {
      quote: "La atención al detalle y el profesionalismo son incomparables. Nuestro negocio creció un 40% después de implementar sus soluciones.",
      avatar: "JL",
      name: "Javier López",
      role: "Director Comercial @ TechCorp"
    },
    {
      quote: "El soporte post-venta es increíble. Siempre disponibles y con soluciones rápidas. Definitivamente los recomiendo al 100%.",
      avatar: "AC",
      name: "Ana Chen",
      role: "Gerente de Operaciones @ Quantum"
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="section-header__label">TESTIMONIOS</div>
          <h2 className="section-header__title">Lo Que Dicen Nuestros Clientes</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <article 
              key={index} 
              className="testimonial-card"
            >
              <div className="testimonial-card__quote">
                {testimonial.quote}
              </div>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{testimonial.avatar}</div>
                <div className="testimonial-card__info">
                  <div className="testimonial-card__name">{testimonial.name}</div>
                  <div className="testimonial-card__role">{testimonial.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
