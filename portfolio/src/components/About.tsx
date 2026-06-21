const About = () => {
  const softSkills = [
    { name: 'Comunicación Efectiva', percentage: 95 },
    { name: 'Liderazgo', percentage: 80 },
    { name: 'Puntualidad & Compromiso', percentage: 100 },
    { name: 'Adaptabilidad', percentage: 70 },
    { name: 'Trabajo en Equipo', percentage: 50 },
  ];

  const infoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  };

  const iconBoxStyle = {
    width: '2.5rem',
    height: '2.5rem',
    backgroundColor: '#d1fae5',
    borderRadius: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <section id="sobre-mi" style={{ padding: '6rem 0', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Sobre <span style={{ color: '#10b981' }}>Mí</span>
        </h2>

        <div style={{ display: 'grid', gap: '3rem' }} className="lg:grid-cols-2 lg:items-start">
          {/* Left Column - Bio */}
          <div>
            <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Soy estudiante del <strong style={{ color: '#111827' }}>7º semestre de Tecnología en Desarrollo de Software</strong> en la Universidad del Valle, Cali. Estoy por finalizar mi carrera y estoy emocionado por comenzar mi carrera profesional como desarrollador.
            </p>
            <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Tengo experiencia trabajando en equipos. Fui <strong style={{ color: '#111827' }}>supervisor en un negocio de comidas rápidas</strong>, donde coordiné personal, supervisé operaciones y brindé excelente atención al cliente. También trabajé como mesero en un restaurante en Medellín, donde desarrollé habilidades de comunicación y servicio.
            </p>
            <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Estas experiencias me enseñaron a entender las necesidades de los usuarios, trabajar bajo presión y ser responsable. Ahora aplico esas lecciones al desarrollo de software: construyo aplicaciones pensando en el usuario final, comunico mis ideas claramente y entrego código de calidad.
            </p>

            {/* Quick Info */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '2rem' }}>
              <div style={infoStyle}>
                <div style={iconBoxStyle}>
                  <svg style={{ width: '1.25rem', height: '1.25rem', color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Ubicación</p>
                  <p style={{ fontWeight: 500, color: '#111827' }}>Cali, Colombia</p>
                </div>
              </div>
              <div style={infoStyle}>
                <div style={iconBoxStyle}>
                  <svg style={{ width: '1.25rem', height: '1.25rem', color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.286 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.714 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.714 5 16.5 5c1.787 0 3.332.477 4.5 1.253v13C19.832 18.477 18.287 18 16.5 18c-1.786 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Educación</p>
                  <p style={{ fontWeight: 500, color: '#111827' }}>Universidad del Valle</p>
                </div>
              </div>
              <div style={infoStyle}>
                <div style={iconBoxStyle}>
                  <svg style={{ width: '1.25rem', height: '1.25rem', color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Email</p>
                  <p style={{ fontWeight: 500, color: '#111827', fontSize: '0.75rem' }}>escobarcordobajuancamilo@gmail.com</p>
                </div>
              </div>
              <div style={infoStyle}>
                <div style={iconBoxStyle}>
                  <svg style={{ width: '1.25rem', height: '1.25rem', color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Teléfono</p>
                  <p style={{ fontWeight: 500, color: '#111827' }}>+57 315 311 9362</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Soft Skills */}
          <div style={{ backgroundColor: '#f9fafb', borderRadius: '1rem', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '1.5rem' }}>
              Habilidades Blandas
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {softSkills.map((skill) => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500, color: '#374151' }}>{skill.name}</span>
                    <span style={{ color: '#10b981', fontWeight: 600 }}>{skill.percentage}%</span>
                  </div>
                  <div style={{ height: '0.75rem', backgroundColor: '#e5e7eb', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(to right, #10b981, #34d399)',
                        borderRadius: '9999px',
                        transition: 'width 1s ease-out',
                        width: `${skill.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#111827', marginBottom: '1rem' }}>Intereses</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Basquetbol', 'Tecnología', 'Programación', 'Lectura', 'Diseño UX', 'Aprendizaje Continuo'].map((interest) => (
                  <span
                    key={interest}
                    style={{ padding: '0.25rem 0.75rem', backgroundColor: 'white', borderRadius: '9999px', fontSize: '0.875rem', color: '#374151', border: '1px solid #e5e7eb' }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
