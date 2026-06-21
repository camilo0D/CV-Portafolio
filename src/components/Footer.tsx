const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#sobre-mi', label: 'Sobre Mí' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#skills', label: 'Skills' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <footer style={{ backgroundColor: '#111827', color: 'white' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gap: '2rem', marginBottom: '2rem' }} className="md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#inicio" style={{ fontSize: '1.5rem', fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#34d399', textDecoration: 'none' }}>
              JC
            </a>
            <p style={{ color: '#9ca3af', marginTop: '1rem' }}>
              Desarrollador de Software apasionado por crear soluciones que impactan a los usuarios.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '1rem' }}>Enlaces Rápidos</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.2s' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '1rem' }}>Contacto</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ color: '#9ca3af' }}>
                <a
                  href="mailto:escobarcordobajuancamilo@gmail.com"
                  style={{ color: '#9ca3af', textDecoration: 'none' }}
                >
                  escobarcordobajuancamilo@gmail.com
                </a>
              </li>
              <li style={{ color: '#9ca3af' }}>
                <a
                  href="tel:+573153119362"
                  style={{ color: '#9ca3af', textDecoration: 'none' }}
                >
                  315 311 9362
                </a>
              </li>
              <li style={{ color: '#9ca3af' }}>Buenaventura, Colombia</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ paddingTop: '2rem', borderTop: '1px solid #374151', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }} className="sm:flex-row sm:justify-between">
          <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
            © {currentYear} Juan Camilo Escobar Córdoba. Todos los derechos reservados.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href="https://github.com/camilo0D"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#9ca3af', padding: '0.25rem' }}
              aria-label="GitHub"
            >
              <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/camilo-ec-546363300/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#9ca3af', padding: '0.25rem' }}
              aria-label="LinkedIn"
            >
              <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
