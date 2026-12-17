import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

export function Experiencia() {
  const experiencias = [
    {
      puesto: 'Desarrollador Full-Stack',
      organizacion: 'BikeSystem · Sistema en Producción (Cliente Real)',
      periodo: '2025 – Actualidad',
      destacado: true,
      puntos: [
        'Relevamiento y desarrollo end-to-end (equipo de 2) de un sistema comercial de gestión en TypeScript, React, Electron, Node.js/Express y PostgreSQL.',
        'API REST con autenticación JWT, auditoría automática de cambios, control de permisos por rol y 67 tests automatizados (Vitest y Supertest).',
        'CI con GitHub Actions, actualizaciones automáticas vía GitHub Releases, entorno web reproducible con Docker + Nginx y soporte evolutivo activo en producción.',
      ],
    },
    {
      puesto: 'Técnico de Soporte IT (Medios de Pago)',
      organizacion: 'SISCARD S.A.',
      periodo: 'Oct 2022 – Nov 2024',
      destacado: false,
      puntos: [
        'Diagnóstico y resolución presencial y remota de incidentes de software, hardware y conectividad en terminales de pago de comercios clientes.',
        'Gestión de tickets priorizando incidencias críticas en operación comercial y documentación de soluciones recurrentes.',
        'Instalación, configuración de terminales y capacitación a usuarios no técnicos para reducir errores operativos.',
      ],
    },
  ];

  return (
    <section
      id="experiencia"
      style={{
        padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem)',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <h2 className="section-title">Experiencia y Formación</h2>

      <div className="exp-grid">
        {experiencias.map((item, idx) => (
          <article
            key={idx}
            className={`tarjeta-animada exp-card ${item.destacado ? 'exp-card-featured' : ''}`}
          >
            <div className="exp-header">
              <div className="exp-heading">
                <span className="exp-icon" aria-hidden="true">
                  <FaBriefcase />
                </span>
                <div>
                  <h3 className="exp-role">{item.puesto}</h3>
                  <p className="exp-org">{item.organizacion}</p>
                </div>
              </div>
              <span className="exp-period">{item.periodo}</span>
            </div>

            <ul className="exp-bullets">
              {item.puntos.map((punto, i) => (
                <li key={i}>{punto}</li>
              ))}
            </ul>
          </article>
        ))}

        <article className="tarjeta-animada exp-card exp-card-edu">
          <div className="exp-header">
            <div className="exp-heading">
              <span className="exp-icon exp-icon-edu" aria-hidden="true">
                <FaGraduationCap />
              </span>
              <div>
                <h3 className="exp-role">Técnico Superior en Desarrollo de Software</h3>
                <p className="exp-org">ITEC &quot;El Molino&quot;, Esperanza</p>
              </div>
            </div>
            <span className="exp-period">Egresado 2026</span>
          </div>
          <p className="exp-edu-note">
            Proyecto final / tesis: <strong>BikeSystem</strong>, desarrollado junto a un compañero, entregado y actualmente en uso real en producción.
          </p>
        </article>
      </div>
    </section>
  );
}
