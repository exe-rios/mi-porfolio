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
        <p className="subtitulo">Desarrollador Full-Stack Junior · TypeScript, React, Node.js &amp; PostgreSQL</p>
        <p className="descripcion">
          Técnico Superior en Desarrollo de Software (ITEC El Molino) con experiencia diseñando,
          construyendo y manteniendo sistemas en producción con TypeScript, React, Node.js, Express,
          PostgreSQL y Docker. Complemento mi perfil técnico con más de 2 años en Soporte Técnico IT,
          uniendo calidad de código con foco real en el negocio y el usuario final.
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