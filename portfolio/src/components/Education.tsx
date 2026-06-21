const Education = () => {
  const education = [
    {
      institution: 'Universidad del Valle',
      degree: 'Tecnología en Desarrollo de Software',
      period: '2022 - 2024',
      status: '7º Semestre (Finalizando)',
      description: 'Formación integral en desarrollo de software, incluyendo programación, bases de datos, desarrollo web y metodologías ágiles.',
      icon: '🎓',
    },
    {
      institution: 'Institución Educativa Teófilo Roberto Potes',
      degree: 'Bachiller Técnico - Especialidad en Comercio',
      period: '2019 - 2021',
      status: 'Completado',
      description: 'Formación técnica con enfoque en comercio y administración.',
      icon: '📚',
    },
    {
      institution: 'Institución Educativa José Ramón Bejarano',
      degree: 'Bachillerato',
      period: '2017 - 2018',
      status: 'Completado',
      description: 'Educación secundaria básica.',
      icon: '📖',
    },
  ];

  const certifications = [
    {
      name: 'Marketing Digital a través de Redes Sociales',
      issuer: 'MinTIC - Ministerio de Tecnologías de la Información y las Comunicaciones',
      duration: '48 horas',
      date: 'Febrero 2026',
      icon: '📱',
    },
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Educación & <span style={{ color: '#10b981' }}>Certificaciones</span>
        </h2>

        {/* Education Timeline */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '2rem' }}>Formación Académica</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {education.map((edu) => (
              <div
                key={edu.institution}
                style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid #a7f3d0' }}
              >
                {/* Timeline dot */}
                <div style={{ position: 'absolute', left: '-0.625rem', top: 0, width: '1.25rem', height: '1.25rem', backgroundColor: '#10b981', borderRadius: '9999px', border: '4px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />

                <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="sm:flex-row sm:items-start">
                    <div style={{ fontSize: '2.5rem' }}>{edu.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }} className="sm:flex-row sm:items-center sm:justify-between">
                        <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827' }}>{edu.institution}</h4>
                        <span style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: 500 }}>{edu.period}</span>
                      </div>
                      <p style={{ fontWeight: 600, color: '#374151', marginBottom: '0.25rem' }}>{edu.degree}</p>
                      <p style={{ fontSize: '0.875rem', color: '#059669', marginBottom: '0.5rem' }}>{edu.status}</p>
                      <p style={{ color: '#4b5563' }}>{edu.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '2rem' }}>Certificaciones</h3>
          <div style={{ display: 'grid', gap: '1.5rem' }} className="md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '4px solid #10b981' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ fontSize: '2.5rem' }}>{cert.icon}</div>
                  <div>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827', marginBottom: '0.25rem' }}>{cert.name}</h4>
                    <p style={{ color: '#4b5563', marginBottom: '0.5rem' }}>{cert.issuer}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.875rem', backgroundColor: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>
                        {cert.duration}
                      </span>
                      <span style={{ fontSize: '0.875rem', backgroundColor: '#f3f4f6', color: '#374151', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
