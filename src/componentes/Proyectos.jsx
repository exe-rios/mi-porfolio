import { useEffect } from 'react';
import { FaGithub, FaPlayCircle, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

export function Proyectos({ videoActivo, setVideoActivo }) {
  useEffect(() => {
    if (!videoActivo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoActivo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoActivo, setVideoActivo]);

  const proyectoDestacado = {
    titulo: 'BikeSystem (Gestión Comercial y Taller)',
    etiqueta: 'En producción · Cliente real',
    descripcion:
      'Sistema de gestión comercial y taller mecánico desarrollado en equipo de 2 para una bicicletería real. Incluye ventas, stock, tablero Kanban de taller, garantías con aviso de primer service, clientes, proveedores y reportes financieros. API REST con autenticación JWT, PostgreSQL 16 con auditoría y roles, 67 tests automatizados, actualizaciones vía GitHub Releases y entorno web reproducible con Docker + Nginx (datos ficticios).',
    tecnologias: [
      'TypeScript',
      'React 19',
      'Electron',
      'Node.js',
      'Express 5',
      'PostgreSQL 16',
      'Docker',
      'Nginx',
      'Vitest',
    ],
    previewImg: `${import.meta.env.BASE_URL}bikesystem-preview.png`,
    demoUrl: `${import.meta.env.BASE_URL}bikesystem-demo.mp4`,
    repoUrl: 'https://github.com/exe-rios/BikeSystem',
  };

  const otrosProyectos = [
    {
      titulo: 'Análisis de Retención y Abandono en Videojuegos',
      etiqueta: 'Python · Análisis de datos',
      descripcion:
        'Pipeline en Python para depurar y analizar una encuesta real de 558 jugadores. Unifica diferencias de formato, detecta y recupera 170 registros desplazados en el Excel original, genera 6 visualizaciones clave y valida el procesamiento mediante pruebas unitarias.',
      tecnologias: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Unittest'],
      repoUrl: 'https://github.com/exe-rios/gaming-retention-analysis',
    },
    {
      titulo: 'Arquitectura de Base de Datos Relacional',
      etiqueta: 'PostgreSQL · PL/pgSQL',
      descripcion:
        'Modelado relacional completo (DER), scripts DDL y DML, vistas, procedimientos almacenados, triggers de integridad y control de permisos por roles (DCL).',
      tecnologias: ['PostgreSQL', 'PL/pgSQL', 'SQL', 'Triggers y Vistas'],
      repoUrl: 'https://github.com/exe-rios/base-de-datos-II',
    },
  ];

  return (
    <section
      id="proyectos"
      style={{
        padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem)',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <h2 className="section-title">Mis Proyectos</h2>

      {/* Tarjeta destacada a ancho completo para BikeSystem */}
      <article className="tarjeta-animada featured-project-card">
        <div className="featured-project-content">
          <span className="project-badge project-badge-featured">
            {proyectoDestacado.etiqueta}
          </span>

          <h3 className="project-title project-title-featured">
            {proyectoDestacado.titulo}
          </h3>

          <p className="project-desc">{proyectoDestacado.descripcion}</p>

          <div className="project-tech-list">
            {proyectoDestacado.tecnologias.map((tech, i) => (
              <span key={i} className="project-tech-pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="project-actions">
            <button
              type="button"
              onClick={() => setVideoActivo(proyectoDestacado)}
              className="btn-primary"
            >
              <FaPlayCircle /> Ver Demo (1:10)
            </button>
            <a
              href={proyectoDestacado.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FaGithub /> Ver en GitHub
            </a>
          </div>
        </div>

        <button
          type="button"
          className="featured-preview-btn"
          onClick={() => setVideoActivo(proyectoDestacado)}
          aria-label="Reproducir video demo de BikeSystem"
        >
          <img
            src={proyectoDestacado.previewImg}
            alt="Captura del tablero Kanban de taller en BikeSystem"
            className="featured-preview-img"
            loading="lazy"
          />
          <span className="featured-preview-overlay">
            <span className="featured-play-chip">
              <FaPlayCircle /> Reproducir demo
            </span>
          </span>
        </button>
      </article>

      {/* Grilla simétrica de 2 columnas para los otros proyectos técnicos */}
      <div className="secondary-projects-grid">
        {otrosProyectos.map((proyecto, index) => (
          <article key={index} className="tarjeta-animada project-card">
            <span className="project-badge">{proyecto.etiqueta}</span>

            <h3 className="project-title">{proyecto.titulo}</h3>

            <p className="project-desc">{proyecto.descripcion}</p>

            <div className="project-tech-list">
              {proyecto.tecnologias.map((tech, i) => (
                <span key={i} className="project-tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={proyecto.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub /> Ver en GitHub
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Modal de reproducción embebida para ver la demo sin salir del portfolio */}
      {videoActivo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Demo de ${videoActivo.titulo}`}
          onClick={() => setVideoActivo(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.84)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '940px',
              backgroundColor: '#18181b',
              borderRadius: '14px',
              border: '1px solid #3f3f46',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                padding: '0.85rem 1.15rem',
                borderBottom: '1px solid #27272a',
              }}
            >
              <strong style={{ color: '#fff', fontSize: '0.98rem' }}>
                Demo — {videoActivo.titulo}
              </strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {videoActivo.demoUrl && (
                  <a
                    href={videoActivo.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: '#a5b4fc',
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                    }}
                  >
                    <FaExternalLinkAlt /> Pantalla completa / Abrir
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setVideoActivo(null)}
                  aria-label="Cerrar demo"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#27272a',
                    color: '#fff',
                    border: '1px solid #3f3f46',
                    borderRadius: '6px',
                    padding: '0.35rem 0.5rem',
                    cursor: 'pointer',
                  }}
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div style={{ width: '100%', backgroundColor: '#000', display: 'flex', justifyContent: 'center' }}>
              <video
                src={videoActivo.demoUrl}
                controls
                autoPlay
                playsInline
                style={{
                  width: '100%',
                  maxHeight: '78vh',
                  display: 'block',
                  backgroundColor: '#000',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
