const Hero = () => {
  return (
    <section
      id="inicio"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #111827 0%, #064e3b 50%, #1f2937 100%)',
        paddingTop: '5rem',
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }} className="lg:flex-row lg:items-center lg:gap-16">
          {/* Photo */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: '14rem',
              height: '14rem',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '4px solid #10b981',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                alt="Juan Camilo Escobar Córdoba"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{
              position: 'absolute',
              bottom: '-0.75rem',
              right: '-0.75rem',
              backgroundColor: '#10b981',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: 600,
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            }}>
              Disponible
            </div>
          </div>

          {/* Content */}
          <div style={{ textAlign: 'center' }} className="lg:text-left">
            <p style={{ color: '#34d399', fontWeight: 500, fontSize: '1.125rem', marginBottom: '0.75rem' }} className="animate-pulse">
              Hola, soy
            </p>
            <h1 style={{ fontSize: '2.5rem', fontFamily: 'Inter, sans-serif', fontWeight: 800, color: 'white', marginBottom: '1rem', lineHeight: 1.2 }} className="md:text-5xl lg:text-6xl">
              Juan Camilo
              <span style={{ display: 'block', color: '#34d399' }}>Escobar Córdoba</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#9ca3af', marginBottom: '1.5rem' }} className="md:text-2xl">
              Desarrollador de Software | React & TypeScript
            </p>
            <p style={{ color: '#6b7280', maxWidth: '36rem', marginBottom: '2rem', fontSize: '1.125rem' }}>
              Estudiante de 7º semestre en la Universidad del Valle. Apasionado por
              frontend, mapas interactivos y crear soluciones que impactan a los usuarios.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }} className="sm:flex-row lg:justify-start">
              <a href="#proyectos" className="btn-primary">
                <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Ver Proyectos
              </a>
              <a href="#contacto" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                border: '2px solid rgba(255,255,255,0.3)',
                color: 'white',
                fontWeight: 600,
                borderRadius: '0.5rem',
                textDecoration: 'none',
                backgroundColor: 'rgba(255,255,255,0.1)',
                transition: 'all 0.3s',
              }}>
                <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contactar
              </a>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }} className="lg:justify-start">
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, color: '#34d399' }}>7º</p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Semestre</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, color: '#34d399' }}>1+</p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Proyecto Fullstack</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, color: '#34d399' }}>95%</p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Comunicación</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, color: '#34d399' }}>100%</p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Compromiso</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
