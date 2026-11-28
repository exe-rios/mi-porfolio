import { FaGithub } from 'react-icons/fa';

export function Proyectos() {
  const listaProyectos = [
    {
      titulo: "BikeSystem (Gestión Comercial y Taller)",
      etiqueta: "En producción | Cliente real",
      descripcion:
        "Sistema de gestión para una bicicletería y taller mecánico que se usa a diario. Incluye punto de venta, garantías, control de stock, tablero Kanban de reparaciones, gestión de clientes, proveedores y reportes financieros. Desarrollado en monorepo con React, TypeScript, Electron, Node.js, Express y PostgreSQL 16, con 67 tests automatizados y actualizaciones automáticas mediante GitHub Releases.",
      tecnologias: ["React 19", "TypeScript", "Electron", "Node.js", "Express 5", "PostgreSQL", "Vitest"],
      repoUrl: "https://github.com/exe-rios/BikeSystem"
    },
    {
      titulo: "Análisis de Retención y Abandono en Videojuegos",
      etiqueta: "Python | Análisis de datos",
      descripcion:
        "Scripts en Python para depurar y analizar una encuesta real respondida por 558 jugadores. El proceso unifica diferencias de mayúsculas y minúsculas, detecta y recupera 170 registros que tenían columnas corridas en el Excel original, genera 6 gráficos y valida los datos con pruebas unitarias.",
      tecnologias: ["Python", "Pandas", "Matplotlib", "Seaborn", "Unittest"],
      repoUrl: "https://github.com/exe-rios/gaming-retention-analysis"
    },
    {
      titulo: "Sistema de Gestión Hotelera",
      etiqueta: "Python | App de escritorio",
      descripcion:
        "Aplicación de escritorio con interfaz gráfica hecha en Python y Tkinter para administrar un hotel. Permite cargar reservas, registrar huéspedes y controlar el estado de las habitaciones guardando los datos en JSON.",
      tecnologias: ["Python", "Tkinter", "JSON", "CRUD"],
      repoUrl: "https://github.com/exe-rios/gestion-hotelera"
    },
    {
      titulo: "Base de Datos Relacional (BD II)",
      etiqueta: "PostgreSQL | PL/pgSQL",
      descripcion:
        "Trabajo práctico de diseño e implementación de una base de datos relacional completa: diagrama entidad-relación, creación de tablas, carga de datos, vistas, procedimientos almacenados, triggers y control de permisos.",
      tecnologias: ["PostgreSQL", "PL/pgSQL", "SQL", "Triggers y Vistas"],
      repoUrl: "https://github.com/exe-rios/base-de-datos-II"
    },
    {
      titulo: "Portfolio Web Personal",
      etiqueta: "Frontend | React",
      descripcion:
        "Sitio web personal hecho desde cero con React y Vite para mostrar mis proyectos, tecnologías y formas de contacto, con diseño adaptable a celular y fondo interactivo.",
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
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}