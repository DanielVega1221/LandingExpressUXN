/* ============================================
   CONFIGURACIÓN DE SECCIONES
   ============================================
   
   Este archivo contiene un ejemplo de cómo
   estructurar la configuración de secciones
   para proyectos más complejos.
   
   Para uso básico, simplemente comenta/descomenta
   las secciones en App.jsx
============================================ */

export const sectionsConfig = {
  hero: {
    enabled: true,
    title: "Hero Section",
    description: "Navegación + título hero + CTAs + marquee"
  },
  features: {
    enabled: true,
    title: "Features Section",
    description: "Grid de características con iconos"
  },
  showcase: {
    enabled: true,
    title: "Showcase Section",
    description: "Split layout con preview de código"
  },
  stats: {
    enabled: true,
    title: "Stats Section",
    description: "Métricas animadas con barras de progreso"
  },
  testimonials: {
    enabled: true,
    title: "Testimonials Section",
    description: "Testimonios de clientes en grid"
  },
  cta: {
    enabled: true,
    title: "CTA Section",
    description: "Call to action con orbes animados"
  },
  footer: {
    enabled: true,
    title: "Footer Section",
    description: "Footer con links y redes sociales"
  }
};

// Función helper para verificar si una sección está habilitada
export const isSectionEnabled = (sectionName) => {
  return sectionsConfig[sectionName]?.enabled ?? false;
};

// Obtener todas las secciones habilitadas
export const getEnabledSections = () => {
  return Object.entries(sectionsConfig)
    .filter(([, config]) => config.enabled)
    .map(([name, config]) => ({ name, ...config }));
};
