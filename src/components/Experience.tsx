const Experience = () => {
  const experiences = [
    {
      title: 'Supervisor',
      company: 'Negocio de Salchipapas',
      location: 'Buenaventura, Colombia',
      period: '2021 - 2023',
      type: 'Tiempo completo',
      responsibilities: [
        'Supervisión general del equipo de trabajo',
        'Coordinación del personal y asignación de tareas',
        'Atención directa a clientes y resolución de problemas',
        'Apoyo en operaciones diarias del negocio',
        'Manejo de caja y control de inventario',
      ],
      skills: ['Liderazgo', 'Atención al cliente', 'Gestión de equipos', 'Resolución de problemas'],
    },
    {
      title: 'Mesero',
      company: 'Restaurante',
      location: 'Medellín, Colombia',
      period: '2020 - 2021',
      type: 'Trabajo informal (14 años)',
      responsibilities: [
        'Atención directa a clientes en mesa',
        'Toma de pedidos y recomendaciones del menú',
        'Servicio en mesa y seguimiento de órdenes',
        'Apoyo en cocina cuando fue necesario',
        'Mantenimiento del área de trabajo',
      ],
      skills: ['Comunicación', 'Servicio al cliente', 'Trabajo bajo presión', 'Colaboración'],
    },
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#0a1020' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Experiencia <span style={{ color: '#10b981' }}>Laboral</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experiences.map((exp) => (
            <div
              key={exp.company}
              style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(16,185,129,0.1)', boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
            >
              {/* Header */}
              <div style={{ background: 'linear-gradient(to right, #064e3b, #065f46)', padding: '1rem 1.5rem', borderBottom: '1px solid rgba(16,185,129,0.2)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>{exp.title}</h3>
                    <p style={{ color: '#6ee7b7' }}>{exp.company} - {exp.location}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ color: 'white', fontWeight: 500 }}>{exp.period}</p>
                    <p style={{ color: '#6ee7b7', fontSize: '0.875rem' }}>{exp.type}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gap: '1.5rem' }} className="md:grid-cols-2">
                  {/* Responsibilities */}
                  <div>
                    <h4 style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Responsabilidades
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#94a3b8' }}>
                          <svg style={{ width: '1rem', height: '1rem', color: '#10b981', marginTop: '0.25rem', flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Habilidades Desarrolladas
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: '9999px', fontSize: '0.875rem', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transfer Note */}
        <div style={{ marginTop: '3rem', background: 'linear-gradient(to right, rgba(16,185,129,0.05), rgba(16,185,129,0.02))', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center', border: '1px solid rgba(16,185,129,0.1)' }}>
          <p style={{ color: '#64748b' }}>
            <strong style={{ color: '#94a3b8' }}>Nota:</strong> Desde joven aprendí el valor del trabajo y la responsabilidad.
            Estas experiencias me enseñaron a entender las necesidades de los usuarios,
            trabajar bajo presión y comunicarme con claridad. Hoy aplico esas lecciones al desarrollo de software.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
