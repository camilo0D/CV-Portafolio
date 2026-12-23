import { useState } from 'react';

const links = [
  ['#proyectos', 'Proyectos'],
  ['#habilidades', 'Habilidades'],
  ['#sobre-mi', 'Sobre mí'],
  ['#contacto', 'Contacto'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap">
        <a href="#inicio" className="brand">Juan Camilo Escobar</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu" className={open ? 'nav open' : 'nav'} aria-label="Principal">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
