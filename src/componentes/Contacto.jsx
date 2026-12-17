import { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaFileDownload, FaCopy, FaCheck } from 'react-icons/fa';

const EMAIL = 'eriosdeveloper@gmail.com';

export function Contacto() {
  const [copiado, setCopiado] = useState(false);
  const cvUrl = `${import.meta.env.BASE_URL}CV_Exequiel_Rios_FullStack.pdf`;

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contacto"
      style={{
        padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem)',
        maxWidth: '820px',
        margin: '0 auto',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <h2 className="section-title" style={{ marginBottom: '1rem' }}>
        Contacto
      </h2>

      <p style={{ color: '#cbd5e1', marginBottom: '0.75rem', fontSize: 'clamp(1rem, 2.6vw, 1.15rem)' }}>
        ¿Buscás sumar un desarrollador Full-Stack comprometido a tu equipo? ¡Hablemos!
      </p>

      <p style={{ color: '#94a3b8', marginBottom: '1.5rem', fontSize: '0.96rem' }}>
        Esperanza, Santa Fe, Argentina · Disponible: remoto / híbrido
      </p>

      {/* Email visible con botón rápido de copiar */}
      <div className="email-copy-box">
        <span className="email-copy-text">{EMAIL}</span>
        <button
          type="button"
          onClick={copiarEmail}
          className="email-copy-btn"
          aria-label="Copiar correo electrónico"
        >
          {copiado ? (
            <>
              <FaCheck /> ¡Copiado!
            </>
          ) : (
            <>
              <FaCopy /> Copiar
            </>
          )}
        </button>
      </div>

      {/* Botones principales de contacto */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <a
          href={`mailto:${EMAIL}`}
          className="btn-primary"
          style={{ padding: '0.78rem 1.35rem', fontSize: '0.96rem' }}
        >
          <FaEnvelope /> Enviarme un Correo
        </a>

        <a
          href="https://www.linkedin.com/in/exequiel-rios/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-linkedin"
        >
          <FaLinkedin /> LinkedIn
        </a>

        <a
          href="https://github.com/exe-rios"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ padding: '0.78rem 1.35rem', fontSize: '0.96rem' }}
        >
          <FaGithub /> GitHub
        </a>
      </div>

      {/* Botón destacado para el CV */}
      <div style={{ marginTop: '2rem', borderTop: '1px solid #2d2d35', paddingTop: '2rem' }}>
        <a
          href={cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cv-outline"
        >
          <FaFileDownload /> Descargar CV (PDF)
        </a>
      </div>
    </section>
  );
}
