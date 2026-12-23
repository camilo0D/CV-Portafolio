const email = 'escobarcordobajuancamilo@gmail.com';

export default function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="wrap">
        <h2>Hablemos</h2>
        <p className="muted" style={{ maxWidth: '36rem', marginBottom: '1.5rem' }}>
          Busco una oportunidad como desarrollador junior. Si tienes una vacante o un proyecto, escríbeme.
        </p>
        <a className="contact-mail" href={`mailto:${email}`}>{email}</a>
        <div className="actions">
          <a className="btn" href="tel:+573153119362">315 311 9362</a>
          <a className="btn" href="https://www.linkedin.com/in/camilo-ec-546363300/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn" href="https://github.com/camilo0D" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
