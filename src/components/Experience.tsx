const jobs = [
  ['2021 – 2023', 'Supervisor, negocio de salchipapas', 'Buenaventura', 'Coordinación del personal, atención al cliente, manejo de caja y control de inventario.'],
  ['2020 – 2021', 'Mesero, restaurante', 'Medellín', 'Atención en mesa, toma de pedidos y apoyo en cocina en horas de alta demanda.'],
];

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="wrap">
        <h2>Experiencia laboral</h2>
        {jobs.map(([when, title, place, text]) => (
          <div className="row" key={title}>
            <span className="when">{when}</span>
            <div><h3>{title}</h3><p>{place}</p><p>{text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
