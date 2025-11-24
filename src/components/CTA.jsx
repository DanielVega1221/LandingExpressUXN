import { useState } from 'react';
import './CTA.css';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^[\d\s\-+()]+$/;
    return phone.length >= 8 && re.test(phone);
  };

  const sanitizeInput = (input) => {
    return input.trim().replace(/[<>]/g, '');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: sanitizeInput(value)
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.email || !validateEmail(formData.email)) {
      newErrors.email = 'Ingrese un email válido';
    }

    if (!formData.phone || !validatePhone(formData.phone)) {
      newErrors.phone = 'Ingrese un teléfono válido';
    }

    if (!formData.message || formData.message.length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatMessage = () => {
    let message = `*Nuevo Mensaje de Contacto*%0A%0A`;
    message += `*Nombre:* ${formData.name}%0A`;
    message += `*Email:* ${formData.email}%0A`;
    message += `*Teléfono:* ${formData.phone}%0A`;
    if (formData.company) {
      message += `*Empresa:* ${formData.company}%0A`;
    }
    message += `%0A*Mensaje:*%0A${formData.message}`;
    return message;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const whatsappNumber = '1234567890'; // Cambiar por tu número de WhatsApp
    const message = formatMessage();
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    setSubmitStatus('success');
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
      setSubmitStatus(null);
    }, 2000);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const emailTo = 'info@tuempresa.com'; // Cambiar por tu email
    const subject = encodeURIComponent(`Nuevo mensaje de ${formData.name}`);
    
    let body = `Nombre: ${formData.name}\n`;
    body += `Email: ${formData.email}\n`;
    body += `Teléfono: ${formData.phone}\n`;
    if (formData.company) {
      body += `Empresa: ${formData.company}\n`;
    }
    body += `\nMensaje:\n${formData.message}`;
    
    const mailtoUrl = `mailto:${emailTo}?subject=${subject}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoUrl;
    
    setSubmitStatus('success');
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
      setSubmitStatus(null);
    }, 2000);
  };

  return (
    <section className="cta" id="cta">
      <div className="cta__background">
        <div className="cta__orbs">
          <div className="cta__orb cta__orb--1"></div>
          <div className="cta__orb cta__orb--2"></div>
        </div>
      </div>
      
      <div className="container">
        <div className="cta__header">
          <h2 className="cta__title">Hablemos de Tu Proyecto</h2>
          <p className="cta__description">
            Completa el formulario y te responderemos en menos de 24 horas.
          </p>
        </div>

        <div className="cta__wrapper">
          {/* Form */}
          <div className="cta__form-container">
            <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
              <div className="cta__form-group">
                <label htmlFor="name" className="cta__label">
                  Nombre completo <span>*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`cta__input ${errors.name ? 'cta__input--error' : ''}`}
                  placeholder="Juan Pérez"
                  maxLength="100"
                />
                {errors.name && <span className="cta__error">{errors.name}</span>}
              </div>

              <div className="cta__form-row">
                <div className="cta__form-group">
                  <label htmlFor="email" className="cta__label">
                    Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`cta__input ${errors.email ? 'cta__input--error' : ''}`}
                    placeholder="juan@empresa.com"
                    maxLength="100"
                  />
                  {errors.email && <span className="cta__error">{errors.email}</span>}
                </div>

                <div className="cta__form-group">
                  <label htmlFor="phone" className="cta__label">
                    Teléfono <span>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`cta__input ${errors.phone ? 'cta__input--error' : ''}`}
                    placeholder="+123 456 7890"
                    maxLength="20"
                  />
                  {errors.phone && <span className="cta__error">{errors.phone}</span>}
                </div>
              </div>

              <div className="cta__form-group">
                <label htmlFor="company" className="cta__label">
                  Empresa (opcional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="cta__input"
                  placeholder="Mi Empresa S.A."
                  maxLength="100"
                />
              </div>

              <div className="cta__form-group">
                <label htmlFor="message" className="cta__label">
                  Mensaje <span>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`cta__textarea ${errors.message ? 'cta__input--error' : ''}`}
                  placeholder="Cuéntanos sobre tu proyecto..."
                  rows="5"
                  maxLength="1000"
                />
                {errors.message && <span className="cta__error">{errors.message}</span>}
              </div>

              <div className="cta__buttons">
                <button 
                  type="button" 
                  className="cta__submit cta__submit--whatsapp"
                  onClick={handleWhatsAppSubmit}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Enviar por WhatsApp
                </button>

                <button 
                  type="button" 
                  className="cta__submit cta__submit--email"
                  onClick={handleEmailSubmit}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Enviar por Email
                </button>
              </div>

              {submitStatus === 'success' && (
                <div className="cta__message cta__message--success">
                  ✓ ¡Mensaje enviado! Te contactaremos pronto.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="cta__message cta__message--error">
                  ✗ Error al enviar. Por favor, intenta nuevamente.
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="cta__info">
            <div className="cta__info-card">
              <div className="cta__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div className="cta__info-content">
                <h3 className="cta__info-title">Email</h3>
                <a href="mailto:info@tuempresa.com" className="cta__info-link">
                  info@tuempresa.com
                </a>
              </div>
            </div>

            <div className="cta__info-card">
              <div className="cta__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div className="cta__info-content">
                <h3 className="cta__info-title">Teléfono</h3>
                <a href="tel:+1234567890" className="cta__info-link">
                  +123 456 7890
                </a>
              </div>
            </div>

            <div className="cta__info-card">
              <div className="cta__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div className="cta__info-content">
                <h3 className="cta__info-title">Horario de Atención</h3>
                <p className="cta__info-text">Lunes a Viernes</p>
                <p className="cta__info-text">9:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div className="cta__info-card">
              <div className="cta__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="cta__info-content">
                <h3 className="cta__info-title">Ubicación</h3>
                <p className="cta__info-text">Ciudad, País</p>
                <p className="cta__info-text">Dirección principal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
