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
    { name: 'React', bgColor: '#3b82f6' },
    { name: 'TypeScript', bgColor: '#2563eb' },
    { name: 'Tailwind CSS', bgColor: '#06b6d4' },
    { name: 'Leaflet', bgColor: '#22c55e' },
    { name: 'Node.js', bgColor: '#16a34a' },
    { name: 'Express', bgColor: '#4b5563' },
    { name: 'JWT', bgColor: '#ef4444' },
    { name: 'REST API', bgColor: '#f97316' },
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
    <section id="proyectos" style={{ padding: '6rem 0', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="section-title">
          Mi <span style={{ color: '#10b981' }}>Proyecto</span>
        </h2>

        {/* Main Project Card */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', overflow: 'hidden' }}>
          {/* Project Header */}
          <div style={{ background: 'linear-gradient(to right, #059669, #10b981)', padding: '1.5rem 2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="md:flex-row md:items-center md:justify-between">
              <div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>
                  FoodMap
                </h3>
                <p style={{ color: '#a7f3d0', fontSize: '1.125rem' }}>
                  Plataforma de Mapeo Gastronómico en Cali
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '9999px', color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
                  Fullstack
                </span>
                <span style={{ padding: '0.5rem 1rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '9999px', color: 'white', fontSize: '0.875rem', fontWeight: 500 }}>
                  React
                </span>
              </div>
            </div>
          </div>

          {/* Project Image */}
          <div style={{ position: 'relative', aspectRatio: '16/9', backgroundColor: '#f3f4f6' }}>
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877f9d91f16?w=1200&h=600&fit=crop"
              alt="FoodMap - Mapa de restaurantes en Cali"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    style={{ padding: '0.25rem 0.75rem', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '9999px', color: '#1f2937', fontSize: '0.875rem', fontWeight: 500 }}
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
              <div style={{ backgroundColor: '#fef2f2', borderRadius: '0.75rem', padding: '1.5rem', border: '1px solid #fecaca' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '2rem', height: '2rem', backgroundColor: '#fee2e2', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#dc2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#111827' }}>El Problema</h4>
                </div>
                <p style={{ color: '#4b5563' }}>
                  Usuarios en Cali pierden tiempo buscando opciones de comida en múltiples aplicaciones.
                  No existe una plataforma centralizada para descubrir restaurantes cercanos.
                </p>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', borderRadius: '0.75rem', padding: '1.5rem', border: '1px solid #bbf7d0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '2rem', height: '2rem', backgroundColor: '#dcfce7', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#16a34a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#111827' }}>La Solución</h4>
                </div>
                <p style={{ color: '#4b5563' }}>
                  FoodMap centraliza toda la información gastronómica de Cali en un mapa interactivo
                  con ubicación en tiempo real, filtros avanzados y sistema de favoritos.
                </p>
              </div>
            </div>

            {/* Features */}
            <h4 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#111827', marginBottom: '1rem' }}>Características Principales</h4>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }} className="sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} style={{ backgroundColor: '#f9fafb', borderRadius: '0.75rem', padding: '1.25rem', transition: 'background-color 0.3s' }}>
                  <div style={{ width: '3rem', height: '3rem', backgroundColor: '#d1fae5', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669', marginBottom: '0.75rem' }}>
                    {feature.icon}
                  </div>
                  <h5 style={{ fontWeight: 600, color: '#111827', marginBottom: '0.5rem' }}>{feature.title}</h5>
                  <p style={{ color: '#4b5563', fontSize: '0.875rem' }}>{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Learnings */}
            <div style={{ background: 'linear-gradient(to right, #ecfdf5, #f9fafb)', borderRadius: '0.75rem', padding: '1.5rem', marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#111827', marginBottom: '1rem' }}>Aprendizajes Clave</h4>
              <div style={{ display: 'grid', gap: '0.75rem' }} className="sm:grid-cols-2">
                {learnings.map((learning, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: '#10b981', marginTop: '0.125rem', flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span style={{ color: '#374151' }}>{learning}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Meta */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Mi Rol</p>
                  <p style={{ fontWeight: 600, color: '#111827' }}>Desarrollador Fullstack</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>Estado</p>
                  <p style={{ fontWeight: 600, color: '#10b981' }}>En Desarrollo</p>
                </div>
              </div>

              {/* Links */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href="https://github.com/juancamiloescobar/foodmap-frontend"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#111827', color: 'white', borderRadius: '0.5rem', textDecoration: 'none', transition: 'background-color 0.2s' }}
                >
                  <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  Frontend
                </a>
                <a
                  href="https://github.com/juancamiloescobar/foodmap-backend"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#111827', color: 'white', borderRadius: '0.5rem', textDecoration: 'none', transition: 'background-color 0.2s' }}
                >
                  <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  Backend
                </a>
                <a
                  href="#"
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

        {/* More Projects Hint */}
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Más proyectos en desarrollo...</p>
          <a
            href="https://github.com/juancamiloescobar"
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
      </div>
    </section>
  );
};

export default Projects;
