import './App.css'

// ============================================
// IMPORTAR COMPONENTES
// ============================================
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Gallery from './components/Gallery'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

// ============================================
// APP PRINCIPAL
// ============================================
// Para activar/desactivar secciones:
// - Comenta el <Component /> que no quieras mostrar
// - Descomenta el que quieras activar
// - El diseño se mantiene coherente sin importar
//   qué secciones estén activas
// ============================================

function App() {
  return (
    <div className="app">
      
      {/* NAVBAR */}
      <Navbar />

      {/* SECCIÓN 1: HERO */}
      <Hero />

      {/* SECCIÓN 2: ABOUT US */}
      <AboutUs />

      {/* SECCIÓN 3: FEATURES */}
      <Features />

      {/* SECCIÓN 4: SHOWCASE */}
      <Showcase />

      {/* SECCIÓN 5: GALLERY (GALERÍA DE FOTOS) */}
      <Gallery />

      {/* SECCIÓN 6: STATS */}
      {/* <Stats /> */}

      {/* SECCIÓN 7: TESTIMONIALS */}
      <Testimonials />

      {/* SECCIÓN 8: CTA (Call To Action) */}
      <CTA />

      {/* SECCIÓN 9: FOOTER */}
      <Footer />

    </div>
  )
}

export default App
