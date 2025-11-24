# 📖 Guía de Uso Rápida

## 🚀 Inicio Rápido

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` (o el puerto que indique la terminal)

## 🎯 Activar/Desactivar Secciones

### Método Simple (Recomendado)

Abre `src/App.jsx` y comenta las secciones que no necesites:

```jsx
// ✅ Esta sección está ACTIVA
<Hero />

// ❌ Esta sección está INACTIVA
{/* <Showcase /> */}
```

### Ejemplo: Landing Mínima (Solo Hero + CTA + Footer)

```jsx
function App() {
  return (
    <div className="app">
      <Hero />
      {/* <Features /> */}
      {/* <Showcase /> */}
      {/* <Stats /> */}
      {/* <Testimonials /> */}
      <CTA />
      <Footer />
    </div>
  )
}
```

### Ejemplo: Landing Completa

```jsx
function App() {
  return (
    <div className="app">
      <Hero />
      <Features />
      <Showcase />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}
```

## 🎨 Cambiar Colores del Tema

Abre `src/index.css` y modifica las variables en `:root`:

```css
:root {
  --electric: #00FFF0;    /* ← Cambia este color */
  --accent: #FF2E97;      /* ← Y este también */
  --shadow: #0A0118;      /* ← Background principal */
}
```

**Ver más temas en:** `THEMES.css`

## ✏️ Personalizar Contenido

### 1. Cambiar el logo
Busca en `src/components/Hero.jsx` y `Footer.jsx`:
```jsx
<div className="nav__logo">TU_LOGO</div>
```

### 2. Modificar el título hero
En `src/components/Hero.jsx`:
```jsx
<h1 className="hero__title">
  <span className="hero__title-line">TU</span>
  <span className="hero__title-line hero__title-line--accent">TÍTULO</span>
  <span className="hero__title-line">AQUÍ</span>
</h1>
```

### 3. Cambiar las features
En `src/components/Features.jsx`, modifica el array `features`:
```jsx
const features = [
  {
    icon: (...),
    title: "Tu Feature",
    description: "Tu descripción",
    highlight: false
  },
  // ... más features
];
```

### 4. Editar testimonios
En `src/components/Testimonials.jsx`, modifica el array `testimonials`:
```jsx
const testimonials = [
  {
    quote: "Tu testimonio aquí",
    avatar: "AB",
    name: "Tu Nombre",
    role: "Tu Rol",
    accent: false
  },
  // ... más testimonios
];
```

## 🔧 Agregar una Nueva Sección

### Paso 1: Crear el componente
Crea `src/components/MiSeccion.jsx`:
```jsx
import './MiSeccion.css';

export default function MiSeccion() {
  return (
    <section className="mi-seccion" id="mi-seccion">
      <div className="container">
        <h2>Mi Nueva Sección</h2>
        {/* Tu contenido aquí */}
      </div>
    </section>
  );
}
```

### Paso 2: Crear los estilos
Crea `src/components/MiSeccion.css`:
```css
.mi-seccion {
  padding: var(--space-2xl) 0;
  background: var(--shadow-light);
}
```

### Paso 3: Agregar a App.jsx
```jsx
import MiSeccion from './components/MiSeccion'

function App() {
  return (
    <div className="app">
      <Hero />
      <Features />
      <MiSeccion />  {/* ← Tu nueva sección */}
      <Footer />
    </div>
  )
}
```

## 📱 Responsive

Todos los componentes son responsive por defecto. Para ajustar breakpoints, busca en los archivos CSS:

```css
@media (max-width: 768px) {
  /* Tablet */
}

@media (max-width: 480px) {
  /* Mobile */
}
```

## 🎭 Modificar Animaciones

Las animaciones están definidas con `@keyframes` en cada archivo CSS del componente.

Por ejemplo, para cambiar la velocidad del marquee en Hero:
```css
/* En Hero.css */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee {
  animation: marquee 30s linear infinite; /* ← Cambia 30s */
}
```

## 🔍 Debugging

### El layout se ve roto
- ✅ Verifica que todos los imports de CSS estén presentes
- ✅ Asegúrate de que `index.css` se importe en `main.jsx`

### Los colores no cambian
- ✅ Verifica que modificaste las variables en `:root` dentro de `src/index.css`
- ✅ Recarga la página con Ctrl+Shift+R (hard refresh)

### Las fuentes no cargan
- ✅ Verifica tu conexión a internet (Google Fonts)
- ✅ El `@import` debe estar en `src/index.css`

## 📦 Build para Producción

```bash
npm run build
```

Los archivos optimizados estarán en la carpeta `dist/`

Para previsualizar el build:
```bash
npm run preview
```

## 🎯 Tips Pro

### 1. Usa clases de utilidad
Reutiliza las clases globales definidas en `index.css`:
```jsx
<button className="btn btn--primary">Click</button>
<button className="btn btn--ghost">Click</button>
```

### 2. Aprovecha las variables CSS
```css
.mi-elemento {
  color: var(--electric);
  padding: var(--space-md);
  transition: all var(--transition-base);
}
```

### 3. Mantén la consistencia
- Usa las fuentes definidas: `var(--font-display)`, `var(--font-body)`, `var(--font-mono)`
- Respeta el espaciado: `var(--space-sm)`, `var(--space-md)`, etc.
- Sigue la paleta de colores establecida

## 🆘 Soporte

- **Documentación completa**: Revisa `README.md`
- **Ejemplos de temas**: Revisa `THEMES.css`
- **Errores de build**: Ejecuta `npm install` de nuevo

---

**Happy coding! 🚀**
