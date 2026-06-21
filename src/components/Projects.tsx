const Projects = () => {
  const features = [
    {
      icon: (
        <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Mapa Interactivo',
      description: 'Geolocalización en tiempo real con React Leaflet para descubrir restaurantes cercanos',
    },
    {
      icon: (
        <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: 'Búsqueda Avanzada',
      description: 'Filtros por tipo de comida, ubicación, horario y calificación',
    },
    {
      icon: (
        <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Favoritos Personalizados',
      description: 'Sistema de usuario con login y guardado de lugares favoritos',
    },
    {
      icon: (
        <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Diseño Responsive',
      description: 'Interfaz adaptable a desktop, tablet y móvil',
    },
  ];

  const techStack = [
    { name: 'React' },
    { name: 'TypeScript' },
    { name: 'Tailwind CSS' },
    { name: 'Leaflet' },
    { name: 'Node.js' },
    { name: 'Express' },
    { name: 'JWT' },
    { name: 'REST API' },
  ];

  const learnings = [
    'Integración de APIs geoespaciales (Leaflet)',
    'Manejo de estado complejo en React',
    'Comunicación frontend-backend con REST APIs',
    'Autenticación y autorización con JWT',
    'Diseño responsivo y UX orientado al usuario',
    'Componentes reutilizables y separación de responsabilidades',
  ];

  return (
    <section id="proyectos" style={{ padding: '6rem 0', backgroundColor: '#060d16' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Mi <span style={{ color: '#10b981' }}>Proyecto</span>
        </h2>

        {/* Main Project Card */}
        <div style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', border: '1px solid rgba(16,185,129,0.15)', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          {/* Project Header */}
          <div style={{ background: 'linear-gradient(to right, #064e3b, #065f46)', padding: '1.5rem 2rem', borderBottom: '1px solid rgba(16,185,129,0.2)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="md:flex-row md:items-center md:justify-between">
              <div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>
                  FoodMap
                </h3>
                <p style={{ color: '#6ee7b7', fontSize: '1.125rem' }}>
                  Plataforma de Mapeo Gastronómico Mundial
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '9999px', color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
                  Fullstack
                </span>
                <span style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '9999px', color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
                  React
                </span>
              </div>
            </div>
          </div>

          {/* Project Image */}
          <div style={{ position: 'relative', aspectRatio: '16/9', backgroundColor: '#0a1020' }}>
            <img
              src="/image.png"
              alt="FoodMap - Plataforma de mapeo gastronómico mundial"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,13,22,0.8), transparent)' }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(15,26,46,0.9)', borderRadius: '9999px', color: '#34d399', fontSize: '0.8rem', fontWeight: 500, border: '1px solid rgba(16,185,129,0.3)' }}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project Content */}
          <div style={{ padding: '2rem' }}>
            {/* Problem & Solution */}
            <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }} className="md:grid-cols-2">
              <div style={{ backgroundColor: 'rgba(239,68,68,0.05)', borderRadius: '0.75rem', padding: '1.5rem', border: '1px solid rgba(239,68,68,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '2rem', height: '2rem', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#ef4444' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#e2e8f0' }}>El Problema</h4>
                </div>
                <p style={{ color: '#64748b' }}>
                  Usuarios pierden tiempo buscando opciones de comida en múltiples aplicaciones.
                  No existe una plataforma centralizada para descubrir restaurantes cercanos en cualquier ciudad del mundo.
                </p>
              </div>
              <div style={{ backgroundColor: 'rgba(16,185,129,0.05)', borderRadius: '0.75rem', padding: '1.5rem', border: '1px solid rgba(16,185,129,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '2rem', height: '2rem', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#e2e8f0' }}>La Solución</h4>
                </div>
                <p style={{ color: '#64748b' }}>
                  FoodMap centraliza información gastronómica en un mapa interactivo
                  con ubicación en tiempo real, filtros avanzados y sistema de favoritos, diseñado para usuarios en cualquier ciudad del mundo.
                </p>
              </div>
            </div>

            {/* Features */}
            <h4 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '1rem' }}>Características Principales</h4>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }} className="sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '0.75rem', padding: '1.25rem', border: '1px solid rgba(16,185,129,0.08)', transition: 'border-color 0.3s' }}>
                  <div style={{ width: '3rem', height: '3rem', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', marginBottom: '0.75rem' }}>
                    {feature.icon}
                  </div>
                  <h5 style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.5rem' }}>{feature.title}</h5>
                  <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Learnings */}
            <div style={{ background: 'rgba(16,185,129,0.03)', borderRadius: '0.75rem', padding: '1.5rem', marginBottom: '2rem', border: '1px solid rgba(16,185,129,0.08)' }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '1rem' }}>Aprendizajes Clave</h4>
              <div style={{ display: 'grid', gap: '0.75rem' }} className="sm:grid-cols-2">
                {learnings.map((learning, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981', marginTop: '0.125rem', flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span style={{ color: '#94a3b8' }}>{learning}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Meta */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Mi Rol</p>
                  <p style={{ fontWeight: 600, color: '#e2e8f0' }}>Desarrollador Fullstack</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Estado</p>
                  <p style={{ fontWeight: 600, color: '#10b981' }}>En Desarrollo</p>
                </div>
              </div>

              {/* Links */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href="https://github.com/camilo0D"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.08)', color: '#e2e8f0', borderRadius: '0.5rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)', transition: 'background-color 0.2s' }}
                >
                  <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  Ver GitHub
                </a>
                <a
                  href="https://foodmap.ds2.eleueleo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#10b981', color: 'white', borderRadius: '0.5rem', textDecoration: 'none', transition: 'background-color 0.2s' }}
                >
                  <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Demo
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub CTA */}
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ color: '#64748b', marginBottom: '1rem' }}>Más proyectos en desarrollo...</p>
          <a
            href="https://github.com/camilo0D"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            Ver GitHub
          </a>
        </div>

        {/* Infrastructure Projects — original style */}
        <div style={{ marginTop: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ height: '2px', flex: 1, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.4))' }} />
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#64748b', whiteSpace: 'nowrap', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Proyectos de Infraestructura
            </h3>
            <div style={{ height: '2px', flex: 1, background: 'linear-gradient(to left, transparent, rgba(16,185,129,0.4))' }} />
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }} className="lg:grid-cols-2">

            {/* Infra Card 1 */}
            <div style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(56,189,248,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'linear-gradient(to right, #1e3a5f, #0f2942)', padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(56,189,248,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
                      <span style={{ fontSize: '1.125rem' }}>🌐</span>
                      <h4 style={{ fontWeight: 700, color: 'white', fontSize: '1.1rem' }}>Red Corporativa Descentralizada</h4>
                    </div>
                    <p style={{ color: '#7dd3fc', fontSize: '0.875rem' }}>Infraestructura de red completa virtualizada</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(56,189,248,0.12)', borderRadius: '9999px', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(56,189,248,0.2)' }}>Sysadmin</span>
                    <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '9999px', color: '#34d399', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(16,185,129,0.2)' }}>VirtualBox</span>
                  </div>
                </div>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '1rem' }}>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  Implementación de una infraestructura de red completa con más de 7 servidores virtuales (firewall, web, proxy, correo, DNS, DHCP, base de datos y cliente Linux/Windows) usando VirtualBox y Ubuntu Server 20.04.
                </p>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Servicios implementados</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {['iptables (Firewall)', 'Apache2', 'Squid (Proxy)', 'Postfix/Dovecot', 'BIND9 (DNS)', 'DHCP', 'MySQL', 'Ubuntu Server 20.04'].map((tag) => (
                      <span key={tag} style={{ padding: '0.2rem 0.55rem', borderRadius: '9999px', fontSize: '0.75rem', color: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', marginTop: 'auto' }} />
                <a
                  href="https://docs.google.com/document/d/1iHLFFcj5qZyAY794LkkE_vM7CLM9lPh9/export?format=docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, padding: '9px 18px', borderRadius: '8px', background: '#4f8ef7', color: '#fff', textDecoration: 'none', cursor: 'pointer' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Descargar documentación
                </a>
              </div>
            </div>

            {/* Infra Card 2 */}
            <div style={{ backgroundColor: '#0f1a2e', borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(167,139,250,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'linear-gradient(to right, #2d1b4e, #1e1040)', padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(167,139,250,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.375rem' }}>
                      <span style={{ fontSize: '1.125rem' }}>🏗️</span>
                      <h4 style={{ fontWeight: 700, color: 'white', fontSize: '1.1rem' }}>Infraestructura Empresarial Virtualizada</h4>
                    </div>
                    <p style={{ color: '#c4b5fd', fontSize: '0.875rem' }}>Entorno empresarial con HA, NAS y monitoreo</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(167,139,250,0.12)', borderRadius: '9999px', color: '#a78bfa', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(167,139,250,0.2)' }}>Enterprise</span>
                    <span style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(251,191,36,0.1)', borderRadius: '9999px', color: '#fbbf24', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(251,191,36,0.2)' }}>pfSense</span>
                  </div>
                </div>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '1rem' }}>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  Despliegue de un entorno con TrueNAS (almacenamiento NAS), dos servidores web con balanceo de carga HAProxy, servidor MySQL, monitoreo con Nagios Core y seguridad perimetral con pfSense, todo sobre VirtualBox con Ubuntu 24.04.
                </p>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Servicios implementados</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                    {['TrueNAS SCALE', 'HAProxy', 'Nagios Core', 'pfSense', 'MySQL', 'ZFS / RAID-Z3', 'Ubuntu 24.04', 'NFS'].map((tag) => (
                      <span key={tag} style={{ padding: '0.2rem 0.55rem', borderRadius: '9999px', fontSize: '0.75rem', color: '#a78bfa', backgroundColor: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.15)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', marginTop: 'auto' }} />
                <a
                  href="https://docs.google.com/document/d/1oX9QPx1kFApjCR-W23jDVX2XSULZxXZN/export?format=docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, padding: '9px 18px', borderRadius: '8px', background: '#4f8ef7', color: '#fff', textDecoration: 'none', cursor: 'pointer' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Descargar documentación
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
