# 📋 Documentación - Landing Page Express

## 🎯 Guía de Personalización

Esta plantilla está diseñada para ser fácilmente personalizable. Sigue esta guía para adaptar la landing page a tu proyecto.

---

## 📁 Estructura del Proyecto

```
LandingExpress/
├── src/
│   ├── components/          # Componentes modulares
│   │   ├── Navbar.jsx      # Barra de navegación
│   │   ├── Hero.jsx        # Sección principal
│   │   ├── AboutUs.jsx     # Sobre nosotros
│   │   ├── Features.jsx    # Características/Servicios
│   │   ├── Showcase.jsx    # Metodología
│   │   ├── Gallery.jsx     # Galería de proyectos
│   │   ├── Testimonials.jsx # Testimonios
│   │   ├── CTA.jsx         # Formulario de contacto
│   │   └── Footer.jsx      # Pie de página
│   ├── config.js           # ⚙️ ARCHIVO DE CONFIGURACIÓN PRINCIPAL
│   └── App.jsx             # Orquestador de componentes
├── index.html              # SEO y metadatos
└── README.md
```

---

## 🔧 Configuración Básica

### 1. SEO y Metadatos (`index.html`)

**QUÉ CAMBIAR:**
```html
<!-- Línea 10: Título de la página (50-60 caracteres) -->
<title>Tu Empresa | Soluciones Empresariales Integrales</title>

<!-- Línea 13: Descripción meta (150-160 caracteres) -->
<meta name="description" content="Tu descripción aquí..." />

<!-- Línea 16: Palabras clave -->
<meta name="keywords" content="palabra1, palabra2, palabra3" />

<!-- Línea 22-26: Open Graph (redes sociales) -->
<meta property="og:url" content="https://tudominio.com/" />
<meta property="og:title" content="Tu título" />
<meta property="og:image" content="https://tudominio.com/imagen.jpg" />

<!-- Línea 38: URL canónica -->
<link rel="canonical" href="https://tudominio.com/" />
```

**NO TOCAR:**
- Meta charset
- Meta viewport
- Preconnect para fuentes

---

## 📝 Personalización por Componente

### 🧭 Navbar (`src/components/Navbar.jsx`)

**QUÉ CAMBIAR:**
```jsx
// Línea 8: Nombre de la empresa
<span>TuEmpresa</span>

// Líneas 11-15: Enlaces del menú
<li><a href="#about">Nosotros</a></li>
<li><a href="#features">Servicios</a></li>
// ... etc
```

**TIPS:**
- Los `href` deben coincidir con los `id` de las secciones
- El botón "Contacto" lleva a la sección CTA

---

### 🎨 Hero (`src/components/Hero.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Líneas 33-44: Badges
<span>+500 Proyectos</span>      // Tu número
<span>98% Satisfacción</span>    // Tu estadística

// Línea 48: Label superior
<div className="hero__label">SOLUCIONES EMPRESARIALES INTEGRALES</div>

// Líneas 50-52: Título principal
<h1 className="hero__title">
  Impulsamos el <span className="hero__title-highlight">Crecimiento Digital</span> de tu Empresa
</h1>

// Líneas 54-59: Descripción
<p className="hero__description">Tu descripción aquí...</p>

// Líneas 61-82: Features (3 bullets)
<span>Resultados garantizados en 90 días</span>
<span>Equipo experto con +10 años de experiencia</span>
<span>Soporte técnico 24/7 para tu tranquilidad</span>

// Líneas 85-96: Botones de acción
<a href="#cta" className="btn btn--primary">Comenzar Ahora</a>
<a href="#about" className="btn btn--ghost">Conocer Más</a>
```

**NO TOCAR:**
- Estructura de divs
- Clases CSS
- SVG icons (a menos que quieras cambiar iconos)

**RESPONSIVE:**
- En tablet/móvil se ocultan las cards visuales flotantes
- El contenido se centra automáticamente

---

### 📖 AboutUs (`src/components/AboutUs.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Línea 46: Label
<div className="section-header__label">SOBRE NOSOTROS</div>

// Líneas 47-49: Título
<h2 className="section-header__title">
  Transformamos Ideas en Realidad
</h2>

// Líneas 53-63: Párrafos descriptivos (2 párrafos)
<p>Tu primer párrafo...</p>
<p>Tu segundo párrafo...</p>

// Líneas 66-67: Botones
<a href="#showcase" className="btn btn--primary">Nuestra Metodología</a>
<a href="#cta" className="btn btn--ghost">Contáctanos</a>

// Líneas 8-30: Valores (3 cards)
{
  title: 'Innovación',
  description: 'Tu descripción...'
}
```

---

### 🎯 Features (`src/components/Features.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Línea 58: Label
<div className="section-header__label">NUESTROS SERVICIOS</div>

// Línea 59: Título
<h2 className="section-header__title">Por Qué Elegirnos</h2>

// Líneas 5-54: Array de features (4 servicios)
{
  icon: (/* SVG icon aquí */),
  title: "Soluciones Integrales",
  description: "Ofrecemos servicios completos...",
}
```

**TIPS:**
- Mantén 4 features para mejor balance visual
- Puedes cambiar los iconos SVG por otros de la misma biblioteca
- En responsive, muestra 2 columnas en tablet, 1 en móvil

---

### 🔄 Showcase/Metodología (`src/components/Showcase.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Líneas 5-49: Steps de metodología (4 fases)
{
  number: "01",
  icon: (/* SVG */),
  title: "Análisis",
  description: "Evaluamos tu situación actual..."
}

// Línea 59: Título de la card info
<h3 className="showcase__info-title">Metodología Probada</h3>

// Líneas 60-67: Texto descriptivo

// Líneas 69-72: Estadísticas
<span>98%</span>
<span>Satisfacción</span>

// Líneas 78-85: Beneficios (4 bullets)
<span>Resultados medibles en cada fase</span>
```

**NO TOCAR:**
- La estructura de layout (steps izquierda, info derecha)
- Los arrows entre steps
- Sistema de animaciones

---

### 🖼️ Gallery (`src/components/Gallery.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Línea 31: Label
<div className="section-header__label">GALERÍA</div>

// Línea 32: Título
<h2 className="section-header__title">Nuestros Proyectos</h2>

// Líneas 33-35: Subtítulo
<p className="gallery__subtitle">
  Descubre algunos de nuestros trabajos...
</p>

// Líneas 9-16: Items de galería
// PLACEHOLDER (para desarrollar):
{ id: 1, placeholder: true, title: 'Proyecto 1' }

// IMÁGENES REALES (cuando tengas):
{ id: 1, src: '/images/proyecto1.jpg', alt: 'Descripción del proyecto', title: 'Proyecto 1' }
```

**IMPORTANTE:**
- Para agregar imágenes reales, colócalas en `/public/images/`
- Cambia `placeholder: true` por `src: '/images/tu-imagen.jpg'`
- Mantén 6 items para un grid balanceado

---

### 💬 Testimonials (`src/components/Testimonials.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Líneas 5-27: Array de testimonios (3 testimonios)
{
  name: 'Juan Pérez',
  role: 'CEO, Empresa XYZ',
  text: 'Excelente servicio...',
  rating: 5,
  avatar: '' // Opcional: URL de avatar
}
```

**TIPS:**
- Mantén 3 testimonios para mejor balance
- El rating siempre es 5 estrellas (puedes modificar si necesitas)
- Los avatars son gradientes por defecto (puedes agregar URLs de fotos)

---

### 📧 CTA/Contacto (`src/components/CTA.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Línea 85: Número de WhatsApp
const whatsappNumber = '1234567890'; // Formato: código país + número

// Línea 110: Email de destino
const emailTo = 'info@tuempresa.com';

// Línea 152: Título del formulario
<h2 className="cta__title">Hablemos de Tu Proyecto</h2>

// Líneas 282-352: Tarjetas de información de contacto (4 cards)
<a href="mailto:info@tuempresa.com">info@tuempresa.com</a>
<a href="tel:+1234567890">+123 456 7890</a>
<p className="cta__info-text">Lunes a Viernes</p>
<p className="cta__info-text">Ciudad, País</p>
```

**IMPORTANTE - CONFIGURACIÓN:**
1. **WhatsApp:** Reemplaza `1234567890` con tu número completo (ej: 5491234567890)
2. **Email:** Cambia `info@tuempresa.com` por tu email real
3. **Horarios:** Personaliza los días y horarios de atención
4. **Ubicación:** Agrega tu ciudad y dirección

**FUNCIONALIDAD:**
- Botón verde → Abre WhatsApp con mensaje pre-cargado
- Botón azul → Abre cliente de email del usuario
- Formulario tiene validación en tiempo real
- Sanitización de inputs para seguridad

---

### 🦶 Footer (`src/components/Footer.jsx`)

**QUÉ CAMBIAR:**

```jsx
// Línea 9: Nombre de empresa
<span>TuEmpresa</span>

// Línea 12: Tagline
<p className="footer__tagline">
  Transformamos ideas en resultados excepcionales
</p>

// Líneas 15-21: Enlaces sociales (actualiza URLs)
<a href="https://linkedin.com/company/tuempresa" ...>
<a href="https://facebook.com/tuempresa" ...>
<a href="https://instagram.com/tuempresa" ...>
<a href="https://twitter.com/tuempresa" ...>

// Líneas 31-38: Links de navegación
<li><a href="#about">Nosotros</a></li>
// ... etc

// Líneas 45-60: Información de contacto
<li>Consultoría Gratuita</li>
<li><a href="mailto:info@tuempresa.com">info@tuempresa.com</a></li>
<li><a href="tel:+1234567890">+123 456 7890</a></li>
<li>Ciudad, País</li>

// Línea 69: Copyright
<p>&copy; 2024 TuEmpresa. Todos los derechos reservados.</p>
```

---

## 🎨 Personalización de Estilos

### Colores (`src/index.css`)

```css
/* Líneas 8-22: Variables de color */
:root {
  --primary: #1E40AF;        /* Color principal (azul) */
  --primary-light: #3B82F6;  /* Azul claro */
  --primary-dark: #1E3A8A;   /* Azul oscuro */
  --accent: #F97316;         /* Color de acento (naranja) */
  --accent-light: #FB923C;   /* Naranja claro */
  --accent-dark: #EA580C;    /* Naranja oscuro */
}
```

**CÓMO CAMBIAR LOS COLORES:**
1. Busca tu paleta de colores (ej: coolors.co)
2. Reemplaza los valores hexadecimales
3. Los colores se aplicarán automáticamente en toda la página

**EJEMPLO:**
```css
:root {
  --primary: #059669;        /* Verde */
  --primary-light: #10B981;  
  --primary-dark: #047857;   
  --accent: #DC2626;         /* Rojo */
  --accent-light: #EF4444;   
  --accent-dark: #B91C1C;    
}
```

### Fuentes (`src/index.css`)

```css
/* Línea 24-26: Variables de fuentes */
--font-display: 'Poppins', sans-serif;     /* Títulos */
--font-body: 'Open Sans', sans-serif;      /* Texto */
--font-mono: 'Roboto Mono', monospace;     /* Código */
```

**PARA CAMBIAR FUENTES:**
1. Ve a Google Fonts: https://fonts.google.com
2. Selecciona tus fuentes
3. Copia el link de importación
4. Actualiza línea 6 en `index.css`
5. Cambia las variables en líneas 24-26

---

## 🔌 Activar/Desactivar Secciones

### En `src/App.jsx`:

```jsx
// ACTIVADA (se muestra):
<AboutUs />

// DESACTIVADA (no se muestra):
{/* <Stats /> */}
```

**SECCIONES DISPONIBLES:**
1. ✅ Navbar (siempre activo)
2. ✅ Hero (siempre activo)
3. ✅ AboutUs
4. ✅ Features
5. ✅ Showcase
6. ✅ Gallery
7. ❌ Stats (desactivado por defecto)
8. ✅ Testimonials
9. ✅ CTA
10. ✅ Footer (siempre activo)

---

## 📱 Responsive

### Breakpoints Automáticos:

- **Desktop:** > 1024px
- **Tablet:** 768px - 1024px
- **Móvil:** < 768px

**QUÉ SE ADAPTA AUTOMÁTICAMENTE:**
- Grid de 2 columnas → 1 columna
- Fuentes más pequeñas
- Padding reducido
- Cards apiladas verticalmente
- Navbar compacto (solo logo + botón contacto)
- Hero centrado (se ocultan cards visuales)

**NO NECESITAS TOCAR EL RESPONSIVE**

---

## 🚀 Despliegue

### Antes de desplegar:

1. **Actualizar URLs en `index.html`:**
   ```html
   <meta property="og:url" content="https://TU-DOMINIO.com/" />
   <meta property="og:image" content="https://TU-DOMINIO.com/og-image.jpg" />
   <link rel="canonical" href="https://TU-DOMINIO.com/" />
   ```

2. **Agregar favicon:**
   - Reemplaza `/public/vite.svg` con tu favicon
   - Actualiza línea 5 en `index.html`

3. **Agregar imágenes Open Graph:**
   - Crea `/public/og-image.jpg` (1200x630px recomendado)
   - Crea `/public/twitter-image.jpg` (1200x600px)

4. **Build de producción:**
   ```bash
   npm run build
   ```

5. **Desplegar carpeta `dist/`** en tu hosting

---

## ✅ Checklist de Personalización

### Contenido:
- [ ] Título y descripción meta (SEO)
- [ ] Nombre de empresa en Navbar
- [ ] Hero: badges, título, descripción, features
- [ ] AboutUs: texto y valores
- [ ] Features: 4 servicios
- [ ] Showcase: 4 fases de metodología
- [ ] Gallery: 6 proyectos (con imágenes)
- [ ] Testimonials: 3 testimonios reales
- [ ] CTA: número WhatsApp y email
- [ ] Footer: links sociales, contacto

### Diseño:
- [ ] Colores personalizados (CSS variables)
- [ ] Fuentes personalizadas (opcional)
- [ ] Favicon
- [ ] Imágenes Open Graph

### Configuración:
- [ ] URLs canónicas
- [ ] Links de redes sociales
- [ ] Información de contacto
- [ ] Secciones activas/desactivadas

---

## 🆘 Soporte

### Archivos CRÍTICOS (no modificar estructura):
- `src/index.css` (solo cambiar variables)
- `src/App.css`
- Todos los `.css` de componentes (solo cambiar variables CSS si es necesario)

### Archivos SEGUROS para editar:
- `index.html` (SEO)
- Todos los `.jsx` (contenido de texto)
- `src/config.js` (si lo creas para centralizar datos)

### Si algo se rompe:
1. Revisa la consola del navegador (F12)
2. Verifica que no hayas borrado clases CSS
3. Asegúrate de que los `href` coincidan con los `id` de secciones
4. Revisa que los arrays de datos mantengan la misma estructura

---

## 📊 Rendimiento

### Ya Optimizado:
- ✅ Lazy loading de componentes
- ✅ CSS optimizado con variables
- ✅ Animaciones con CSS (no JavaScript)
- ✅ Fuentes con preconnect
- ✅ Imágenes responsive (cuando agregues)

### Recomendaciones:
- Usa imágenes WebP cuando sea posible
- Comprime imágenes antes de subir
- Mantén imágenes bajo 500KB cada una

---

## 🎯 Próximos Pasos

1. **Personaliza el contenido** siguiendo esta guía
2. **Agrega imágenes reales** en Gallery
3. **Configura WhatsApp y Email** en CTA
4. **Actualiza SEO** en index.html
5. **Prueba responsive** en diferentes dispositivos
6. **Haz build** y despliega

---

**¡Tu landing está lista para personalizar! 🚀**
