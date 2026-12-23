export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="wrap">
        <h2>Sobre mí</h2>
        <div className="two" style={{ gap: '3rem' }}>
          <p>
            Antes de programar trabajé atendiendo gente: fui supervisor en un negocio de comidas rápidas en
            Buenaventura y mesero en un restaurante de Medellín. Ahí aprendí a coordinar un equipo, a trabajar
            bajo presión y a escuchar lo que la otra persona necesita.
          </p>
          <p className="muted">
            Eso me sirve hoy para construir software pensando en quien lo usa, y explica por qué FoodMap no solo
            ayuda al comensal, sino también a quien lleva la caja. Fuera del código me gustan el basquetbol,
            la lectura y el diseño UX.
          </p>
        </div>
      </div>
    </section>
  );
}
