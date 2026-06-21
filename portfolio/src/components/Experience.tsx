const Experience = () => {
  const experiences = [
    {
      title: 'Supervisor',
      company: 'Negocio de Salchipapas',
      location: 'Cali, Colombia',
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
      type: 'Tiempo completo',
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
    <section style={{ padding: '6rem 0', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Experiencia <span style={{ color: '#10b981' }}>Laboral</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experiences.map((exp) => (
            <div
              key={exp.company}
              style={{ backgroundColor: '#f9fafb', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
            >
              {/* Header */}
              <div style={{ background: 'linear-gradient(to right, #059669, #10b981)', padding: '1rem 1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} className="sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>{exp.title}</h3>
                    <p style={{ color: '#a7f3d0' }}>{exp.company} - {exp.location}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ color: 'white', fontWeight: 500 }}>{exp.period}</p>
                    <p style={{ color: '#a7f3d0', fontSize: '0.875rem' }}>{exp.type}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gap: '1.5rem' }} className="md:grid-cols-2">
                  {/* Responsibilities */}
                  <div>
                    <h4 style={{ fontWeight: 600, color: '#111827', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Responsabilidades
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#4b5563' }}>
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
                    <h4 style={{ fontWeight: 600, color: '#111827', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Habilidades Desarrolladas
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          style={{ padding: '0.25rem 0.75rem', backgroundColor: 'white', borderRadius: '9999px', fontSize: '0.875rem', color: '#374151', border: '1px solid #e5e7eb' }}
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
        <div style={{ marginTop: '3rem', background: 'linear-gradient(to right, #ecfdf5, #f9fafb)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: '#374151' }}>
            <strong style={{ color: '#111827' }}>Nota:</strong> Estas experiencias me enseñaron a entender las necesidades de los usuarios,
            trabajar bajo presión y ser responsable. Ahora aplico esas lecciones al desarrollo de software.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
