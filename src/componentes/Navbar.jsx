import { FaFileDownload } from 'react-icons/fa';

export function Navbar() {
  const cvUrl = `${import.meta.env.BASE_URL}CV_Exequiel_Rios_FullStack.pdf`;

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Navegación principal">
        <a href="#sobre-mi" className="navbar-logo" aria-label="Inicio — Exequiel Rios">
          ER
        </a>
        <ul className="navbar-links">
          <li>
            <a href="#sobre-mi" className="navbar-link">
              Sobre Mí
            </a>
          </li>
          <li>
            <a href="#proyectos" className="navbar-link">
              Proyectos
            </a>
          </li>
          <li>
            <a href="#experiencia" className="navbar-link">
              Experiencia
            </a>
          </li>
          <li>
            <a href="#habilidades" className="navbar-link">
              Habilidades
            </a>
          </li>
          <li>
            <a href="#contacto" className="navbar-link">
              Contacto
            </a>
          </li>
        </ul>
        <a
          href={cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cv-btn"
        >
          <FaFileDownload /> CV
        </a>
      </nav>
    </header>
  );
}
