import Section from './Section.jsx';

export default function Resume({ about }) {
  const { cv } = about;
  const fileName = cv.file.split('/').pop();
  const extension = fileName.split('.').pop().toUpperCase();

  return (
    <Section id="cv" number="06" title="Currículum">
      <div className="resume">
        <div className="resume__icon" aria-hidden="true">
          <span>{extension}</span>
        </div>

        <div className="resume__info">
          <h3>{fileName}</h3>
          <p className="mono muted">
            {cv.format} · {cv.size} · Actualizado {cv.updated}
          </p>
          <p className="resume__text">
            Mi CV completo con experiencia, formación, certificaciones y datos de contacto.
          </p>
        </div>

        <div className="resume__actions">
          <a href={cv.file} target="_blank" rel="noreferrer" className="btn btn--ghost">
            Ver CV
          </a>
          <a href={cv.file} download={fileName} className="btn btn--primary">
            Descargar CV
          </a>
        </div>
      </div>
    </Section>
  );
}
