import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav">
        <a href="#hero" className="nav__logo">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>
          <span>TuEmpresa</span>
        </a>
        <ul className="nav__links">
          <li><a href="#about">Nosotros</a></li>
          <li><a href="#features">Servicios</a></li>
          <li><a href="#showcase">Metodología</a></li>
          <li><a href="#testimonials">Testimonios</a></li>
          <li><a href="#cta" className="btn btn--primary btn--sm">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
}
