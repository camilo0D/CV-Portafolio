export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="wrap">
        <div>
          <h1>Juan Camilo Escobar Córdoba</h1>
          <p className="role">Desarrollador de software web y móvil</p>
          <p className="lead">
            Estudio séptimo semestre de Tecnología en Desarrollo de Software en la Universidad del Valle,
            en Buenaventura. Construyo aplicaciones con React y React Native, y también monto los servidores
            Linux y las redes donde funcionan. Busco mi primera oportunidad como desarrollador junior.
          </p>
          <div className="actions">
            <a className="btn btn-main" href="#proyectos">Ver proyectos</a>
            <a className="btn" href="#contacto">Contactarme</a>
            <a className="btn" href="/descargas/Hoja_de_vida_Juan_Camilo_Escobar.pdf" download>Descargar hoja de vida</a>
          </div>
        </div>
        <img src="/images/juan-camilo.webp" width="720" height="900" alt="Juan Camilo Escobar Córdoba" />
      </div>
    </section>
  );
}
