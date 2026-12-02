export default function Hero({ about }) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="mono hero__hello">Hola, soy</p>
          <h1 className="hero__name">{about.name}</h1>
          <h2 className="hero__title">
            {about.title} <span className="accent">·</span> {about.tagline}
          </h2>
          <p className="hero__location mono">{about.location}</p>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn btn--ghost">
              Contactar
            </a>
            {about.cv && (
              <a href={about.cv.file} download className="btn btn--ghost">
                Descargar CV
              </a>
            )}
          </div>
        </div>

        {about.photo && (
          <div className="hero__photo">
            <img src={about.photo} alt={`Foto de ${about.name}`} />
          </div>
        )}
      </div>
    </section>
  );
}
