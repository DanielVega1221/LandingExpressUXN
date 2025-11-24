import { useState } from 'react';
import './Gallery.css';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Array de placeholders para la galería
  // Cuando tengas imágenes, reemplaza los objetos con { src: 'ruta/imagen.jpg', alt: 'Descripción' }
  const galleryItems = [
    { id: 1, placeholder: true, title: 'Proyecto 1' },
    { id: 2, placeholder: true, title: 'Proyecto 2' },
    { id: 3, placeholder: true, title: 'Proyecto 3' },
    { id: 4, placeholder: true, title: 'Proyecto 4' },
    { id: 5, placeholder: true, title: 'Proyecto 5' },
    { id: 6, placeholder: true, title: 'Proyecto 6' },
  ];

  const openModal = (item) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="section-header__label">GALERÍA</div>
          <h2 className="section-header__title">Nuestros Proyectos</h2>
          <p className="gallery__subtitle">
            Descubre algunos de nuestros trabajos más destacados y casos de éxito
          </p>
        </div>

        <div className="gallery__grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery__item">
              {item.placeholder ? (
                <div className="gallery__placeholder">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span>Imagen {item.id}</span>
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="gallery__image"
                />
              )}
              <div className="gallery__overlay">
                <button className="gallery__btn" onClick={() => openModal(item)}>
                  Ver más
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="gallery__modal" onClick={closeModal}>
            <div className="gallery__modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="gallery__modal-close" onClick={closeModal}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
              
              <div className="gallery__modal-body">
                {selectedImage.placeholder ? (
                  <div className="gallery__modal-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <h3>{selectedImage.title}</h3>
                    <p>Aquí se mostrará la imagen completa del proyecto</p>
                  </div>
                ) : (
                  <>
                    <img 
                      src={selectedImage.src} 
                      alt={selectedImage.alt}
                      className="gallery__modal-image"
                    />
                    <div className="gallery__modal-info">
                      <h3>{selectedImage.title}</h3>
                      <p>{selectedImage.description}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
