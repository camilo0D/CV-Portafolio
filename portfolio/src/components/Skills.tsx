const Skills = () => {
  const frontendSkills = [
    { name: 'React', level: 'Intermediate', percentage: 70 },
    { name: 'TypeScript', level: 'Intermediate', percentage: 65 },
    { name: 'JavaScript (ES6+)', level: 'Intermediate', percentage: 75 },
    { name: 'Tailwind CSS', level: 'Intermediate', percentage: 70 },
    { name: 'HTML5 & CSS3', level: 'Intermediate', percentage: 80 },
    { name: 'React Leaflet', level: 'Intermediate', percentage: 65 },
    { name: 'React Hook Form', level: 'Intermediate', percentage: 60 },
  ];

  const backendSkills = [
    { name: 'Node.js', level: 'Intermediate', percentage: 65 },
    { name: 'Express', level: 'Intermediate', percentage: 65 },
    { name: 'REST APIs', level: 'Intermediate', percentage: 70 },
    { name: 'JWT Authentication', level: 'Beginner', percentage: 45 },
    { name: 'PostgreSQL/MongoDB', level: 'Beginner', percentage: 40 },
  ];

  const tools = [
    { name: 'Git & GitHub', icon: '🐙' },
    { name: 'VS Code', icon: '💻' },
    { name: 'Terminal/Bash', icon: '⌨️' },
    { name: 'Vite', icon: '⚡' },
    { name: 'npm', icon: '📦' },
    { name: 'Postman', icon: '🚀' },
  ];

  const getLevelStyle = (level: string) => {
    switch (level) {
      case 'Advanced':
        return { color: '#16a34a', bgColor: '#dcfce7' };
      case 'Intermediate':
        return { color: '#2563eb', bgColor: '#dbeafe' };
      case 'Beginner':
        return { color: '#ea580c', bgColor: '#fed7aa' };
      default:
        return { color: '#4b5563', bgColor: '#f3f4f6' };
    }
  };

  return (
    <section id="skills" style={{ padding: '6rem 0', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Habilidades <span style={{ color: '#10b981' }}>Técnicas</span>
        </h2>

        <div style={{ display: 'grid', gap: '3rem' }} className="lg:grid-cols-2">
          {/* Frontend Skills */}
          <div style={{ backgroundColor: '#f9fafb', borderRadius: '1rem', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '3rem', height: '3rem', backgroundColor: '#3b82f6', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>Frontend Development</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {frontendSkills.map((skill) => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500, color: '#374151' }}>{skill.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 500, color: getLevelStyle(skill.level).color, backgroundColor: getLevelStyle(skill.level).bgColor }}>
                        {skill.level}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{skill.percentage}%</span>
                    </div>
                  </div>
                  <div style={{ height: '0.5rem', backgroundColor: '#e5e7eb', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(to right, #3b82f6, #60a5fa)',
                        borderRadius: '9999px',
                        transition: 'width 1s',
                        width: `${skill.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div style={{ backgroundColor: '#f9fafb', borderRadius: '1rem', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '3rem', height: '3rem', backgroundColor: '#22c55e', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>Backend Development</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {backendSkills.map((skill) => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500, color: '#374151' }}>{skill.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 500, color: getLevelStyle(skill.level).color, backgroundColor: getLevelStyle(skill.level).bgColor }}>
                        {skill.level}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{skill.percentage}%</span>
                    </div>
                  </div>
                  <div style={{ height: '0.5rem', backgroundColor: '#e5e7eb', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(to right, #22c55e, #4ade80)',
                        borderRadius: '9999px',
                        transition: 'width 1s',
                        width: `${skill.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools */}
        <div style={{ marginTop: '3rem', background: 'linear-gradient(to right, #ecfdf5, #f9fafb)', borderRadius: '1rem', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827', marginBottom: '1.5rem', textAlign: 'center' }}>
            Herramientas & Otros
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="sm:grid-cols-3 md:grid-cols-6">
            {tools.map((tool) => (
              <div
                key={tool.name}
                style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '1rem', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{tool.icon}</div>
                <p style={{ fontWeight: 500, color: '#374151', fontSize: '0.875rem' }}>{tool.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Office Skills */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: '#4b5563' }}>
            <strong style={{ color: '#111827' }}>Microsoft Office:</strong> Word, Excel, PowerPoint (Nivel Intermedio)
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
