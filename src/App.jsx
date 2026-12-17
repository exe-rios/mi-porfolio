import { useState } from 'react';
import { FaPlayCircle, FaFileDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { Navbar } from './componentes/Navbar';
import { Experiencia } from './componentes/Experiencia';
import { Proyectos } from './componentes/Proyectos';
import { Contacto } from './componentes/Contacto';
import { Habilidades } from './componentes/Habilidades';
import { FondoAnimado } from './componentes/FondoAnimado';
import './App.css';

function App() {
  const [videoActivo, setVideoActivo] = useState(null);
  const cvUrl = `${import.meta.env.BASE_URL}CV_Exequiel_Rios_FullStack.pdf`;
  const abrirDemoBikeSystem = () =>
    setVideoActivo({
      titulo: 'BikeSystem (Gestión Comercial y Taller)',
      demoUrl: `${import.meta.env.BASE_URL}bikesystem-demo.mp4`,
    });

  return (
    <div className="app-shell">
      <FondoAnimado />
      <Navbar />

      <main id="sobre-mi" className="hero-section">
        <div className="hero-availability">
          <span className="hero-status-dot" aria-hidden="true" />
          Disponible para roles Full-Stack / Backend · Remoto o Híbrido
        </div>

        <h1 className="titulo-principal">Exequiel Rios</h1>
        <p className="subtitulo">
          Desarrollador Full-Stack · TypeScript · React · Node.js · PostgreSQL
        </p>
        <p className="descripcion">
          Construí y mantengo en producción <strong>BikeSystem</strong>, un sistema comercial de
          gestión end-to-end para un cliente real con API REST, autenticación JWT, PostgreSQL y{' '}
          <strong>67 tests automatizados</strong>. Sumo <strong>2 años en Soporte IT en medios de pago</strong>:
          sé diagnosticar incidentes reales bajo presión y comunicarme con usuarios no técnicos.
        </p>

        <div className="hero-cta-group">
          <button
            type="button"
            className="btn-primary hero-btn"
            onClick={abrirDemoBikeSystem}
          >
            <FaPlayCircle /> Ver Demo BikeSystem (1:10)
          </button>

          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary hero-btn"
          >
            <FaFileDownload /> Descargar CV
          </a>
        </div>

        <div className="hero-social-links">
          <a
            href="https://github.com/exe-rios"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
          >
            <FaGithub /> GitHub
          </a>
          <span className="hero-social-sep" aria-hidden="true">·</span>
          <a
            href="https://www.linkedin.com/in/exequiel-rios/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
          >
            <FaLinkedin /> LinkedIn
          </a>
          <span className="hero-social-sep" aria-hidden="true">·</span>
          <a href="#proyectos" className="hero-social-link">
            Ver proyectos ↓
          </a>
        </div>
      </main>

      <Proyectos videoActivo={videoActivo} setVideoActivo={setVideoActivo} />
      <Experiencia />
      <Habilidades />

      <hr className="section-divider" />
      <Contacto />

      <footer className="site-footer">
        © {new Date().getFullYear()} Exequiel Rios · Esperanza, Santa Fe, Argentina
      </footer>
    </div>
  );
}

export default App;
