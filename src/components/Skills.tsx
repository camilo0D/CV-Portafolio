const groups = [
  ['Frontend y móvil', 'React, React Native, Expo, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Leaflet, MapLibre, React Hook Form'],
  ['Backend', 'Node.js, Express, Django, API REST, JWT, PostgreSQL, MongoDB, MySQL'],
  ['Sistemas operativos', 'Ubuntu Desktop y Server, Debian, Linux Mint, Windows 10 y 11, TrueNAS SCALE'],
  ['Redes y servicios', 'DHCP, DNS con BIND9, Apache2, HAProxy, Squid, Postfix, Dovecot, LDAP, NIS, NFS, Nagios Core'],
  ['Virtualización y seguridad', 'VirtualBox, VMware, pfSense, iptables, UFW, NAT'],
  ['Administración Linux', 'systemctl, apt, permisos, Netplan, montaje de discos, compilación desde código fuente'],
  ['Hardware y soporte', 'Instalación de sistemas, BIOS y UEFI, cambio de RAM y discos, mantenimiento preventivo'],
  ['Herramientas', 'Git, GitHub, VS Code, Vite, npm, Postman, Bash, Railway, Microsoft Office'],
];

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="wrap">
        <h2>Habilidades técnicas</h2>
        <div className="skills">
          {groups.map(([name, items]) => (
            <div key={name}><h3>{name}</h3><p>{items}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
