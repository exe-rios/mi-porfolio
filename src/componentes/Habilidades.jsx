// Importamos los logos de las tecnologías
import { FaPython, FaDatabase, FaReact, FaJs, FaHtml5, FaGitAlt, FaVial, FaCogs, FaNodeJs, FaDocker } from 'react-icons/fa';
import { SiTypescript, SiPostgresql, SiExpress, SiElectron, SiVite, SiNginx, SiGithubactions } from 'react-icons/si';

export function Habilidades() {
  const categorias = [
    {
      titulo: "Frontend",
      skills: [
        { nombre: "TypeScript", icono: <SiTypescript color="#3178C6" /> },
        { nombre: "React", icono: <FaReact color="#61DAFB" /> },
        { nombre: "JavaScript (ES6+)", icono: <FaJs color="#F7DF1E" /> },
        { nombre: "Vite", icono: <SiVite color="#646CFF" /> },
        { nombre: "Electron", icono: <SiElectron color="#47848F" /> },
        { nombre: "HTML5 & CSS3", icono: <FaHtml5 color="#E34F26" /> }
      ]
    },
    {
      titulo: "Backend & Bases de Datos",
      skills: [
        { nombre: "Node.js", icono: <FaNodeJs color="#339933" /> },
        { nombre: "Express", icono: <SiExpress color="#ffffff" /> },
        { nombre: "PostgreSQL", icono: <SiPostgresql color="#4169E1" /> },
        { nombre: "SQL / PL/pgSQL", icono: <FaDatabase color="#336791" /> },
        { nombre: "APIs REST & JWT", icono: <FaCogs color="#646CFF" /> },
        { nombre: "Python", icono: <FaPython color="#3776AB" /> }
      ]
    },
    {
      titulo: "Infraestructura & Testing",
      skills: [
        { nombre: "Docker & Compose", icono: <FaDocker color="#2496ED" /> },
        { nombre: "Nginx (Proxy)", icono: <SiNginx color="#009639" /> },
        { nombre: "GitHub Actions CI", icono: <SiGithubactions color="#2088FF" /> },
        { nombre: "Vitest / Supertest", icono: <FaVial color="#28A745" /> },
        { nombre: "Git & GitHub", icono: <FaGitAlt color="#F05032" /> }
      ]
    }
  ];

  return (
    <section
      id="habilidades"
      style={{
        padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem)',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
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
        Habilidades Técnicas
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
        }}
      >
        {categorias.map((cat, index) => (
          <div
            key={index}
            className="tarjeta-animada"
            style={{
              backgroundColor: '#1a1a1a',
              padding: 'clamp(1.25rem, 4vw, 2rem)',
              borderRadius: '15px',
              border: '1px solid #333',
            }}
          >
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: '#fff', textAlign: 'center', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
              {cat.titulo}
            </h3>

            {/* Grilla interna adaptable (evita overflow en pantallas angostas) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
              {cat.skills.map((skill, i) => (
                <div
                  key={i}
                  className="etiqueta-skill"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    backgroundColor: '#252525',
                    padding: '0.8rem',
                    borderRadius: '8px',
                    border: '1px solid #444',
                    minWidth: 0,
                  }}
                >
                  <span style={{ fontSize: '1.5rem', display: 'flex' }}>
                    {skill.icono}
                  </span>
                  <span style={{ color: '#eee', fontSize: '0.9rem', fontWeight: 'bold', overflowWrap: 'anywhere' }}>
                    {skill.nombre}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
