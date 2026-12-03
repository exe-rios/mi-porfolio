import { Navbar } from './componentes/Navbar'
import { Proyectos } from './componentes/Proyectos'
import { Contacto } from './componentes/Contacto'
import { Habilidades } from './componentes/Habilidades'
import { FondoAnimado } from './componentes/FondoAnimado'
import './App.css'

function App() {
  return (
    <div>
      <FondoAnimado />
      <Navbar />

      <main id="sobre-mi" className="hero-section">
        <h1 className="titulo-principal">Exequiel Rios</h1>
        <p className="subtitulo">Desarrollador Full-Stack · TypeScript · React · Node.js · PostgreSQL</p>
        <p className="descripcion">
          Técnico Superior en Desarrollo de Software (ITEC El Molino). Junto a un compañero desarrollé
          BikeSystem como proyecto de tesis para un cliente real, recorriendo el ciclo completo:
          relevamiento de requisitos, desarrollo, testing, entrega y hoy soporte en producción.
          Vengo de 2 años en Soporte Técnico IT: sé cómo usa el software un cliente no técnico
          y cómo resolver un incidente bajo presión.
        </p>
      </main>
      <Habilidades />
      <Proyectos />

      {/* Separador visual y sección de contacto */}
      <hr style={{ borderColor: '#333', margin: '2rem auto', maxWidth: '800px' }} />
      <Contacto />

      {/* Pie de página */}
      <footer style={{ textAlign: 'center', padding: '2rem', color: '#666', fontSize: '0.9rem' }}>
        © {new Date().getFullYear()} Exequiel Rios. Construido con React y Vite.
      </footer>
    </div>
  )
}

export default App