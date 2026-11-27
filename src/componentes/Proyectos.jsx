import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export function Proyectos() {
  const listaProyectos = [
    {
      titulo: "BikeSystem — Gestión Comercial y Taller",
      etiqueta: "En producción · Cliente real",
      descripcion:
        "Sistema integral en arquitectura Monorepo para una bicicletería y taller mecánico real: punto de venta, stock, tablero Kanban de reparaciones, proveedores, auditoría y métricas financieras. Migrado de SQLite a PostgreSQL 16, con seguridad JWT/bcrypt, 67 tests automatizados (Vitest + Supertest) y auto-actualizaciones vía GitHub Releases.",
      tecnologias: ["React 19", "TypeScript", "Electron", "Node.js", "Express 5", "PostgreSQL", "Vitest"],
      repoUrl: "https://github.com/exe-rios/BikeSystem"
    },
    {
      titulo: "Gaming Retention & Churn Analysis",
      etiqueta: "Python ETL · Datos Reales (n=558)",
      descripcion:
        "Pipeline reproducible en Python para auditar, limpiar y analizar una encuesta real de 558 jugadores. Detecta y normaliza 90 inconsistencias de casing, recupera automáticamente 170 registros con columnas desplazadas, genera 6 gráficos en 300 DPI e incluye pruebas unitarias de integridad.",
      tecnologias: ["Python", "Pandas", "Matplotlib", "Seaborn", "ETL", "Unittest"],
      repoUrl: "https://github.com/exe-rios/gaming-retention-analysis"
    },
    {
      titulo: "Sistema de Gestión Hotelera",
      etiqueta: "App de Escritorio · Python",
      descripcion:
        "Aplicación de escritorio con interfaz gráfica (GUI) para la administración de un hotel. Incluye operaciones CRUD completas para gestión de reservas, registro de huéspedes y control del estado de habitaciones con persistencia en JSON.",
      tecnologias: ["Python", "Tkinter", "JSON", "CRUD"],
      repoUrl: "https://github.com/exe-rios/gestion-hotelera"
    },
    {
      titulo: "Modelado y Programación de Base de Datos",
      etiqueta: "PostgreSQL · PL/pgSQL",
      descripcion:
        "Diseño e implementación de una base de datos relacional completa: diagrama entidad-relación (DER), scripts DDL y DML, vistas, procedimientos almacenados, triggers y control de permisos (DCL).",
      tecnologias: ["PostgreSQL", "PL/pgSQL", "SQL", "Triggers & Vistas"],
      repoUrl: "https://github.com/exe-rios/base-de-datos-II"
    },
    {
      titulo: "Portfolio Web Personal (SPA)",
      etiqueta: "Frontend · Mobile First",
      descripcion:
        "Single Page Application responsiva construida desde cero para presentar mi perfil, proyectos y stack técnico, con diseño minimalista, animaciones CSS y partículas interactivas.",
      tecnologias: ["React", "Vite", "JavaScript", "CSS3", "HTML5"],
      repoUrl: "https://github.com/exe-rios/mi-porfolio",
      demoUrl: "https://exe-rios.github.io/mi-porfolio/"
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

              {proyecto.demoUrl && (
                <a
                  href={proyecto.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.5rem 0.95rem',
                    backgroundColor: '#646cff',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '0.88rem',
                    fontWeight: 'bold',
                  }}
                >
                  <FaExternalLinkAlt /> Ver Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}