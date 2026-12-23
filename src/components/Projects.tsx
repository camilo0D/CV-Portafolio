const roles = [
  ['Comensal', 'Busca restaurantes en el mapa, filtra, ve el menú, traza la ruta a pie o en carro, guarda favoritos y deja reseñas.'],
  ['Restaurante', 'Administra su local y su menú, y lleva ventas, caja, clientes, gastos, inventario y reportes mensuales.'],
  ['Empleado', 'Entra con su propia cuenta y solo ve lo que el dueño le permite: vender o registrar gastos y clientes.'],
  ['Administrador', 'Gestiona usuarios, roles, categorías y el estado de cada restaurante de la plataforma.'],
];

const stack = [
  ['Backend', 'Django, PostgreSQL y API REST, desplegado en Railway'],
  ['Acceso', 'JWT con renovación automática de sesión e inicio con Google'],
  ['Rutas', 'OSRM y OpenStreetMap para calcular distancia y tiempo'],
];

const infra = [
  {
    title: 'Red Corporativa Descentralizada',
    text: 'Red empresarial con más de 7 servidores virtuales: firewall, DHCP, DNS, web, proxy, correo y base de datos, con clientes Linux y Windows.',
    tech: 'Ubuntu Server 20.04, VirtualBox, iptables, BIND9, Apache2, Squid, Postfix, Dovecot, MySQL, NIS y NFS',
    href: 'https://docs.google.com/document/d/1iHLFFcj5qZyAY794LkkE_vM7CLM9lPh9/export?format=docx',
  },
  {
    title: 'Infraestructura Empresarial Virtualizada',
    text: 'Dos servidores web con balanceo de carga, almacenamiento compartido, monitoreo en tiempo real con avisos por correo y seguridad perimetral.',
    tech: 'Ubuntu Server 24.04, TrueNAS SCALE, ZFS RAID-Z3, HAProxy, Nagios Core, pfSense, MySQL y NFS',
    href: 'https://docs.google.com/document/d/1oX9QPx1kFApjCR-W23jDVX2XSULZxXZN/export?format=docx',
  },
];

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="wrap">
        <h2>Proyectos</h2>

        <article className="food">
          <div className="food-head">
            <div className="food-title">
              <img src="/images/foodmap-icon.svg" alt="" />
              <h3>FoodMap</h3>
            </div>
            <p>
              Plataforma para descubrir restaurantes en un mapa, con versión web y app para Android. Trabajo en
              ella como desarrollador fullstack y sigue en desarrollo.
            </p>
          </div>

          <div className="food-part">
            <div>
              <h4>Versión web</h4>
              <p>
                Mapa interactivo con geolocalización, filtros por tipo de comida, ubicación, horario y
                calificación, cuentas de usuario y favoritos. Se adapta a computador, tableta y celular.
              </p>
              <p className="tech">React, TypeScript, Tailwind CSS y Leaflet</p>
              <div className="actions">
                <a className="btn btn-food" href="https://foodmap.ds2.eleueleo.com/" {...ext}>Abrir la web</a>
                <a className="btn" href="https://github.com/camilo0D/FoodMap-Interfaces" {...ext}>Contenido y accesibilidad</a>
              </div>
            </div>
            <img className="food-shot" src="/images/foodmap-web.webp" width="1400" height="771" loading="lazy" alt="Página de inicio de la versión web de FoodMap" />
          </div>

          <div className="food-part">
            <div>
              <h4>Versión móvil</h4>
              <p>
                App para Android que calcula la ruta a pie o en carro hasta el restaurante. También le sirve al
                dueño para llevar su negocio desde el celular.
              </p>
              <p className="tech">React Native, Expo, TypeScript, MapLibre y Zod</p>
              <div className="actions">
                <a className="btn btn-food" href="https://github.com/camilo0D/FoodMap-Mobile" {...ext}>Código en GitHub</a>
                <a className="btn" href="https://foodmap-docs-production.up.railway.app" {...ext}>Documentación</a>
              </div>
            </div>
            <div className="phones">
              {['Mapa con restaurantes por descubrir', 'Restaurantes cerca de ti', 'Opiniones y calificaciones'].map((alt, i) => (
                <img key={alt} src={`/images/foodmap-app-${i + 1}.webp`} width="480" height="985" loading="lazy" alt={`App FoodMap: ${alt}`} />
              ))}
            </div>
          </div>

          <div className="roles">
            {roles.map(([name, text]) => (
              <div key={name}><h4>{name}</h4><p>{text}</p></div>
            ))}
          </div>
          <dl className="stack">
            {stack.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </article>

        <h3 className="sub">Redes y servidores</h3>
        <div className="two">
          {infra.map((p) => (
            <article className="card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="muted">{p.tech}</p>
              <a className="btn" href={p.href} {...ext}>Descargar documentación</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
