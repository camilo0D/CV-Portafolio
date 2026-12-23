const items = [
  ['2023 – Actualidad', 'Tecnología en Desarrollo de Software', 'Universidad del Valle, Seccional Pacífico. Séptimo semestre.'],
  ['Febrero 2026', 'Certificado en Marketing Digital a través de Redes Sociales', 'Ministerio TIC y Universidad Distrital Francisco José de Caldas. 48 horas.'],
  ['2019 – 2022', 'Bachiller Técnico, especialidad en Comercio', 'Institución Educativa Técnica Comercial Teófilo Roberto Potes, Buenaventura.'],
  ['2017 – 2018', 'Educación secundaria básica', 'Institución Educativa José Ramón Bejarano.'],
];

export default function Education() {
  return (
    <section id="educacion" className="section">
      <div className="wrap">
        <h2>Educación y certificaciones</h2>
        {items.map(([when, title, text]) => (
          <div className="row" key={title}>
            <span className="when">{when}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
