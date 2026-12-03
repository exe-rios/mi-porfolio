import { useEffect, useState } from 'react';
import { FaGithub, FaPlayCircle, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

export function Proyectos() {
  const [videoActivo, setVideoActivo] = useState(null);

  useEffect(() => {
    if (!videoActivo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoActivo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoActivo]);

  const listaProyectos = [
    {
      titulo: "BikeSystem (Gestión Comercial y Taller)",
      etiqueta: "En producción | Cliente real",
      descripcion:
        "Sistema integral en arquitectura monorepo que digitaliza la operación diaria de una bicicletería y taller mecánico: Punto de Venta (POS), inventario, tablero Kanban de reparaciones, clientes, proveedores, auditoría y reportes financieros. Desarrollado con React 19, TypeScript, Node.js, Express 5 y PostgreSQL 16 (triggers e índices GIN), respaldado por pruebas con Vitest/Supertest, CI en GitHub Actions y entorno web containerizado con Docker Compose y Nginx.",
      tecnologias: ["TypeScript", "React 19", "Node.js", "Express 5", "PostgreSQL 16", "Docker", "Nginx", "Vitest"],
      demoUrl: "https://drive.google.com/file/d/1WuWAjSJZ0a3-aqpyMA56JtNVwKrb8a1M/view?usp=vids_web",
      demoEmbedUrl: "https://drive.google.com/file/d/1WuWAjSJZ0a3-aqpyMA56JtNVwKrb8a1M/preview",
      repoUrl: "https://github.com/exe-rios/BikeSystem"
    },
    {
      titulo: "Análisis de Retención y Abandono en Videojuegos",
      etiqueta: "Python | Análisis de datos",
      descripcion:
        "Pipeline en Python para depurar y analizar una encuesta real de 558 jugadores. Unifica diferencias de formato, detecta y recupera 170 registros desplazados en el Excel original, genera 6 visualizaciones clave y valida el procesamiento mediante pruebas unitarias.",
      tecnologias: ["Python", "Pandas", "Matplotlib", "Seaborn", "Unittest"],
      repoUrl: "https://github.com/exe-rios/gaming-retention-analysis"
    },
    {
      titulo: "Arquitectura de Base de Datos Relacional",
      etiqueta: "PostgreSQL | PL/pgSQL",
      descripcion:
        "Modelado relacional completo (DER), scripts DDL y DML, vistas, procedimientos almacenados, triggers de integridad y control de permisos por roles (DCL).",
      tecnologias: ["PostgreSQL", "PL/pgSQL", "SQL", "Triggers y Vistas"],
      repoUrl: "https://github.com/exe-rios/base-de-datos-II"
    },
    {
      titulo: "Sistema de Gestión Hotelera",
      etiqueta: "Python | App de escritorio",
      descripcion:
        "Aplicación de escritorio orientada a la administración de reservas, registro de huéspedes y control de disponibilidad y estado de habitaciones con persistencia en JSON.",
      tecnologias: ["Python", "Tkinter", "JSON", "CRUD"],
      repoUrl: "https://github.com/exe-rios/gestion-hotelera"
    },
    {
      titulo: "Portfolio Web Personal",
      etiqueta: "Frontend | React",
      descripcion:
        "Sitio web personal hecho desde cero con React y Vite para presentar proyectos, stack técnico y descarga de CV actualizado, con diseño responsivo (Mobile First).",
      tecnologias: ["React", "Vite", "JavaScript", "CSS3", "HTML5"],
      repoUrl: "https://github.com/exe-rios/mi-porfolio"
    }
  ];

  return (
    <section
      id="proyectos"
      style={{
        padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem)',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          fontSize: 'clamp(1.8rem, 6vw, 2.5rem)',
          marginBottom: 'clamp(1.75rem, 6vw, 3rem)',
          color: '#646cff',
        }}
      >
        Mis Proyectos
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
        }}
      >
        {listaProyectos.map((proyecto, index) => (
          <div
            key={index}
            className="tarjeta-animada"
            style={{
              backgroundColor: '#2a2a2a',
              padding: 'clamp(1.25rem, 4vw, 2rem)',
              borderRadius: '12px',
              border: index === 0 ? '1px solid #646cff' : '1px solid #444',
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'left',
            }}
          >
            {proyecto.etiqueta && (
              <span
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: index === 0 ? '#646cff33' : '#1a1a1a',
                  color: index === 0 ? '#a5b4fc' : '#aaa',
                  border: index === 0 ? '1px solid #646cff' : '1px solid #444',
                  padding: '0.2rem 0.7rem',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  fontWeight: 'bold',
                  marginBottom: '0.75rem',
                }}
              >
                {proyecto.etiqueta}
              </span>
            )}

            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.8rem', color: '#fff' }}>
              {proyecto.titulo}
            </h3>

            <p style={{ color: '#ccc', lineHeight: '1.6', marginBottom: '1.25rem', flexGrow: 1, fontSize: '0.95rem' }}>
              {proyecto.descripcion}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
              {proyecto.tecnologias.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: '#1a1a1a',
                    color: '#fff',
                    padding: '0.28rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    border: '1px solid #444',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #3a3a3a' }}>
              {proyecto.demoEmbedUrl && (
                <button
                  type="button"
                  onClick={() => setVideoActivo(proyecto)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.5rem 0.95rem',
                    backgroundColor: '#646cff',
                    color: '#fff',
                    borderRadius: '6px',
                    fontSize: '0.88rem',
                    fontWeight: 'bold',
                    border: '1px solid #646cff',
                    cursor: 'pointer',
                  }}
                >
                  <FaPlayCircle /> Ver Demo
                </button>
              )}
              {proyecto.repoUrl && (
                <a
                  href={proyecto.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.5rem 0.95rem',
                    backgroundColor: '#1a1a1a',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '0.88rem',
                    fontWeight: 'bold',
                    border: '1px solid #555',
                  }}
                >
                  <FaGithub /> Ver en GitHub
                </a>
              )}
            </div>
          </div>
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
            backgroundColor: 'rgba(0, 0, 0, 0.82)',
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
              maxWidth: '920px',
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
                    <FaExternalLinkAlt /> Abrir en Drive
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

            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', backgroundColor: '#000' }}>
              <iframe
                src={videoActivo.demoEmbedUrl}
                title={`Demo de ${videoActivo.titulo}`}
                allow="autoplay; fullscreen"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
