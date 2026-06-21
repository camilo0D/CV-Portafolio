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

  const infraCategories = [
    {
      title: 'Sistemas Operativos',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: '#f97316',
      chips: ['Ubuntu', 'Linux Mint', 'Debian', 'Windows 10/11', 'TrueNAS SCALE'],
    },
    {
      title: 'Virtualización',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
      ),
      color: '#a78bfa',
      chips: ['VirtualBox', 'VMware', 'Clonación de VMs', 'NFS compartido', 'ZFS / RAID-Z3'],
    },
    {
      title: 'Redes y Servidores',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
        </svg>
      ),
      color: '#38bdf8',
      chips: ['DHCP', 'DNS (BIND9)', 'Apache2', 'HAProxy', 'Squid', 'Postfix', 'Dovecot', 'MySQL', 'LDAP', 'Nagios Core'],
    },
    {
      title: 'Seguridad',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: '#f43f5e',
      chips: ['iptables', 'pfSense', 'UFW', 'NAT', 'Reenvío de paquetes IPv4'],
    },
    {
      title: 'Administración Linux',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: '#10b981',
      chips: ['systemctl', 'apt', 'chmod/chown', 'Netplan', 'mount/fstab', 'Compilación desde código fuente'],
    },
    {
      title: 'Hardware y Soporte',
      icon: (
        <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: '#fbbf24',
      chips: ['Instalación de SO', 'USB bootables', 'BIOS/UEFI', 'RAM y discos', 'Mantenimiento de equipos'],
    },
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
        return { color: '#34d399', bgColor: 'rgba(16,185,129,0.15)' };
      case 'Intermediate':
        return { color: '#60a5fa', bgColor: 'rgba(59,130,246,0.15)' };
      case 'Beginner':
        return { color: '#fb923c', bgColor: 'rgba(249,115,22,0.15)' };
      default:
        return { color: '#94a3b8', bgColor: 'rgba(255,255,255,0.05)' };
    }
  };

  return (
    <section id="skills" style={{ padding: '6rem 0', backgroundColor: '#0a1020' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Habilidades <span style={{ color: '#10b981' }}>Técnicas</span>
        </h2>

        {/* Dev Skills */}
        <div style={{ display: 'grid', gap: '3rem', marginBottom: '3rem' }} className="lg:grid-cols-2">
          {/* Frontend Skills */}
          <div style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', padding: '2rem', border: '1px solid rgba(59,130,246,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '3rem', height: '3rem', backgroundColor: 'rgba(59,130,246,0.15)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(59,130,246,0.2)' }}>
                <svg style={{ width: '1.5rem', height: '1.5rem', color: '#60a5fa' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#e2e8f0' }}>Frontend Development</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {frontendSkills.map((skill) => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500, color: '#94a3b8' }}>{skill.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 500, color: getLevelStyle(skill.level).color, backgroundColor: getLevelStyle(skill.level).bgColor }}>
                        {skill.level}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{skill.percentage}%</span>
                    </div>
                  </div>
                  <div style={{ height: '0.5rem', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(to right, #3b82f6, #60a5fa)',
                        borderRadius: '9999px',
                        transition: 'width 1s',
                        width: `${skill.percentage}%`,
                        boxShadow: '0 0 6px rgba(59,130,246,0.4)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', padding: '2rem', border: '1px solid rgba(16,185,129,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '3rem', height: '3rem', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(16,185,129,0.2)' }}>
                <svg style={{ width: '1.5rem', height: '1.5rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#e2e8f0' }}>Backend Development</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {backendSkills.map((skill) => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500, color: '#94a3b8' }}>{skill.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontWeight: 500, color: getLevelStyle(skill.level).color, backgroundColor: getLevelStyle(skill.level).bgColor }}>
                        {skill.level}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{skill.percentage}%</span>
                    </div>
                  </div>
                  <div style={{ height: '0.5rem', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        background: 'linear-gradient(to right, #10b981, #34d399)',
                        borderRadius: '9999px',
                        transition: 'width 1s',
                        width: `${skill.percentage}%`,
                        boxShadow: '0 0 6px rgba(16,185,129,0.4)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Infrastructure & Sysadmin Skills */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ height: '2px', flex: 1, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.4))' }} />
            <h3 style={{ fontWeight: 700, color: '#94a3b8', whiteSpace: 'nowrap', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>
              Infraestructura & Sistemas
            </h3>
            <div style={{ height: '2px', flex: 1, background: 'linear-gradient(to left, transparent, rgba(16,185,129,0.4))' }} />
          </div>

          <div style={{ display: 'grid', gap: '1rem' }} className="sm:grid-cols-2 lg:grid-cols-3">
            {infraCategories.map((cat) => (
              <div
                key={cat.title}
                style={{ backgroundColor: '#0f1a2e', borderRadius: '0.875rem', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.05)', borderTop: `2px solid ${cat.color}20` }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.875rem' }}>
                  <div style={{ color: cat.color, opacity: 0.9 }}>{cat.icon}</div>
                  <h4 style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.9rem' }}>{cat.title}</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {cat.chips.map((chip) => (
                    <span
                      key={chip}
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '9999px',
                        fontSize: '0.78rem',
                        fontWeight: 500,
                        color: cat.color,
                        backgroundColor: `${cat.color}12`,
                        border: `1px solid ${cat.color}25`,
                        lineHeight: 1.6,
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div style={{ background: 'rgba(16,185,129,0.03)', borderRadius: '1rem', padding: '2rem', border: '1px solid rgba(16,185,129,0.08)' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '1.5rem', textAlign: 'center' }}>
            Herramientas & Otros
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="sm:grid-cols-3 md:grid-cols-6">
            {tools.map((tool) => (
              <div
                key={tool.name}
                style={{ backgroundColor: '#0f1a2e', borderRadius: '0.75rem', padding: '1rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{tool.icon}</div>
                <p style={{ fontWeight: 500, color: '#94a3b8', fontSize: '0.875rem' }}>{tool.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Office Skills */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: '#64748b' }}>
            <strong style={{ color: '#94a3b8' }}>Microsoft Office:</strong> Word, Excel, PowerPoint (Nivel Intermedio)
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
