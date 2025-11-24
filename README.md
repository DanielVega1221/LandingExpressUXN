# 🚀 LandingExpress — Plantilla Comercial React + Vite

Una plantilla de landing page **profesional y versátil** con **diseño corporativo moderno** y **arquitectura 100% modular** perfecta para empresas y emprendimientos.

## ✨ Características

- **🎨 Diseño Corporativo**: Paleta profesional azul/naranja con estética empresarial limpia
- **📦 100% Modular**: 8 secciones independientes que puedes activar/desactivar fácilmente
- **⚡ React + Vite**: Stack moderno con desarrollo rápido y HMR
- **🖼️ Galería Integrada**: Componente de galería de fotos listo para personalizar
- **💫 Animaciones Sutiles**: Transiciones profesionales que mejoran la experiencia
- **📱 Totalmente Responsive**: Se adapta perfectamente a todos los dispositivos
- **🔧 Variables CSS**: Sistema de diseño centralizado fácil de personalizar
- **📝 Contenido Genérico**: Textos empresariales listos para adaptar a tu negocio

## 🏗️ Estructura del Proyecto

```
LandingExpress/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # Sección 1: Hero con navegación
│   │   ├── Hero.css
│   │   ├── Features.jsx       # Sección 2: Servicios/Características
│   │   ├── Features.css
│   │   ├── Showcase.jsx       # Sección 3: Metodología/Proceso
│   │   ├── Showcase.css
│   │   ├── Gallery.jsx        # Sección 4: Galería de fotos (vacía)
│   │   ├── Gallery.css
│   │   ├── Stats.jsx          # Sección 5: Estadísticas/Números
│   │   ├── Stats.css
│   │   ├── Testimonials.jsx   # Sección 6: Testimonios de clientes
│   │   ├── Testimonials.css
│   │   ├── CTA.jsx            # Sección 7: Call to Action
│   │   ├── CTA.css
│   │   ├── Footer.jsx         # Sección 8: Footer completo
│   │   └── Footer.css
│   ├── App.jsx               # Componente principal (configuración)
│   ├── App.css
│   ├── index.css             # Variables globales y sistema de diseño
│   ├── animations.css        # Animaciones reutilizables
│   └── main.jsx
├── THEMES.css                # Ejemplos de temas alternativos
├── GUIA.md                   # Guía de uso rápida
└── package.json
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```

### 3. Build para producción
```bash
npm run build
```

## 🎯 Cómo Activar/Desactivar Secciones

Abre `src/App.jsx` y comenta las secciones que no necesites:

```jsx
function App() {
  return (
    <div className="app">
      
      {/* SECCIÓN 1: HERO */}
      <Hero />

      {/* SECCIÓN 2: FEATURES */}
      <Features />

      {/* SECCIÓN 3: SHOWCASE */}
      {/* <Showcase /> */}  {/* ← Esta sección está desactivada */}

      {/* SECCIÓN 4: STATS */}
      <Stats />

      {/* SECCIÓN 5: TESTIMONIALS */}
      <Testimonials />

      {/* SECCIÓN 6: CTA (Call To Action) */}
      <CTA />

      {/* SECCIÓN 7: FOOTER */}
      <Footer />

    </div>
  )
}
```

**El diseño se mantiene coherente** sin importar qué secciones estén activas.

## 🎨 Personalización del Sistema de Diseño

### Variables CSS (en `src/index.css`)

```css
:root {
  /* COLORES — Modifica la paleta completa desde aquí */
  --primary: #1E40AF;         /* Azul corporativo */
  --accent: #F97316;          /* Naranja de acento */
  --background: #FFFFFF;      /* Fondo principal */
  --text-primary: #111827;    /* Texto principal */
  
  /* TIPOGRAFÍA */
  --font-display: 'Poppins', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --font-mono: 'Roboto Mono', monospace;
  
  /* ESPACIADO */
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 6rem;
}
```

### Cambiar Paleta de Colores

Ejemplo para tema verde corporativo:
```css
:root {
  --primary: #059669;
  --accent: #FBBF24;
  --background: #FFFFFF;
}
```

Ejemplo para tema tecnología:
```css
:root {
  --primary: #7C3AED;
  --accent: #EC4899;
  --background: #F9FAFB;
}
```

## 📋 Secciones Disponibles

### 1. **Hero**
- Navegación profesional
- Título impactante con animaciones
- Dos botones de acción (CTA)
- Marquee con valores empresariales

### 2. **Features (Servicios)**
- Grid responsivo de 4 servicios
- Iconos personalizables
- Card destacada
- Contenido genérico empresarial

### 3. **Showcase (Metodología)**
- Layout split con visualización
- Proceso de trabajo detallado
- Lista de beneficios
- Contenido adaptable

### 4. **Gallery (Galería)**
- Grid de 6 items (configurable)
- Placeholders listos para imágenes
- Overlay con botón de acción
- Instrucciones para desarrolladores

### 5. **Stats (Estadísticas)**
- 4 métricas empresariales
- Barras de progreso animadas
- Números impactantes
- Grid responsive

### 6. **Testimonials (Testimonios)**
- Grid de 3 testimonios reales
- Avatares con iniciales
- Card destacada
- Citas profesionales

### 7. **CTA (Llamado a la Acción)**
- Fondo degradado corporativo
- Título persuasivo
- Dos botones de conversión
- Mensaje de confianza

### 8. **Footer**
- Logo y descripción
- 3 columnas de navegación
- Enlaces a redes sociales
- Copyright y créditos

## 🎭 Principios de Diseño Aplicados

## 🎯 Ideal Para

- **Empresas de servicios**: Consultoría, agencias, desarrollo
- **Startups**: Presentación de producto o servicio
- **Profesionales independientes**: Portfolios y servicios
- **E-commerce**: Presentación de marca o categoría
- **Eventos**: Promoción y registro

## 🎨 Principios de Diseño

### ✅ Lo que encontrarás:
- **Paleta Corporativa**: Azul profesional + Naranja como acento
- **Tipografía Moderna**: Poppins para títulos, Open Sans para cuerpo
- **Diseño Limpio**: Espaciado generoso, jerarquía clara
- **Backgrounds Sutiles**: Degradados suaves, efectos de profundidad
- **Animaciones Profesionales**: Transiciones elegantes que mejoran UX
- **Componentes Versátiles**: Fáciles de personalizar para cualquier industria

## 🛠️ Tecnologías

- **React 18**: Componentes funcionales modernos
- **Vite**: Build tool ultra-rápido con HMR
- **CSS Puro**: Sin dependencias, metodología BEM
- **Google Fonts**: Poppins, Open Sans, Roboto Mono
- **Diseño Mobile-First**: Responsive desde el inicio

## 📦 Sin Dependencias Externas

- ✅ Cero librerías de animación (CSS puro)
- ✅ Cero frameworks CSS (Tailwind, Bootstrap, etc.)
- ✅ Cero iconos de librerías (SVGs inline)
- ✅ Código limpio y mantenible

## 📝 Licencia

Open Source — Usa, modifica, y distribuye libremente.

## 📷 Personalizar la Galería

La galería viene lista pero vacía. Para agregar tus imágenes:

1. Abre `src/components/Gallery.jsx`
2. Modifica el array `galleryItems`:

```jsx
const galleryItems = [
  { id: 1, src: '/images/proyecto1.jpg', alt: 'Proyecto 1' },
  { id: 2, src: '/images/proyecto2.jpg', alt: 'Proyecto 2' },
  // ... más imágenes
];
```

3. Coloca tus imágenes en la carpeta `public/images/`
4. ¡Listo! La galería mostrará tus fotos automáticamente

## 🎯 Casos de Uso

- Empresas de servicios profesionales
- Startups y emprendimientos digitales
- Agencias de marketing y publicidad
- Consultorías y asesorías
- Portfolios corporativos
- Presentación de productos o servicios

## 💡 Tips de Personalización

### Cambiar el contenido de una sección
Edita el JSX dentro del componente correspondiente en `src/components/`.

### Agregar una nueva sección
1. Crea `NuevaSeccion.jsx` y `NuevaSeccion.css` en `src/components/`
2. Importa y agrega en `src/App.jsx`
3. El diseño se integrará automáticamente

### Modificar animaciones
Busca los `@keyframes` en los archivos CSS y ajusta los valores.

---

**Diseñado con intención • Construido para destacar**
