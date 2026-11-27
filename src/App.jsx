import { Navbar } from './componentes/Navbar'
import { Proyectos } from './componentes/Proyectos'
import { Contacto } from './componentes/Contacto'
import { Habilidades } from './componentes/Habilidades'
import { FondoAnimado } from './componentes/FondoAnimado'
import { FaGithub, FaFileDownload, FaArrowDown } from 'react-icons/fa'
import './App.css'

function App() {
  const cvUrl = `${import.meta.env.BASE_URL}Exequiel_Rios_CV.pdf`

  return (
    <div>
      <FondoAnimado />
      <Navbar />

      <main id="sobre-mi" className="hero-section">
        <h1 className="titulo-principal">Exequiel Rios</h1>
        <p className="subtitulo">Desarrollador Full-Stack · Técnico Superior en Desarrollo de Software</p>
        <p className="descripcion">
          Técnico Superior en Desarrollo de Software (ITEC El Molino) enfocado en construir
          soluciones reales con TypeScript, React, Node.js, Express y PostgreSQL. Combino
          desarrollo de software en producción —desde bases de datos y APIs seguras hasta
          interfaces web y de escritorio— con experiencia previa en soporte técnico IT.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            marginTop: '2rem',
          }}
        >
          <a
            href="#proyectos"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.4rem',
              backgroundColor: '#646cff',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
            }}
          >
            <FaArrowDown /> Ver Proyectos
          </a>
          <a
            href="https://github.com/exe-rios"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.4rem',
              backgroundColor: '#252525',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              border: '1px solid #444',
            }}
          >
            <FaGithub /> GitHub
          </a>
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.4rem',
              backgroundColor: 'transparent',
              color: '#646cff',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              border: '2px solid #646cff',
            }}
          >
            <FaFileDownload /> Descargar CV
          </a>
        </div>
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