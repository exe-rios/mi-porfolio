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
        <p className="subtitulo">Desarrollador Full-Stack | Técnico Superior en Desarrollo de Software</p>
        <p className="descripcion">
          Soy Técnico Superior en Desarrollo de Software recibido en ITEC El Molino.
          Trabajo principalmente con TypeScript, React, Node.js, Express y PostgreSQL,
          desarrollando aplicaciones completas desde la base de datos y el backend hasta
          la interfaz de usuario. También tengo experiencia previa en soporte técnico IT
          y trato directo con clientes.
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