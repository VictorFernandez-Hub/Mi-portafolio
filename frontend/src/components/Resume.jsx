import Section from './Section.jsx';

export default function Resume({ about }) {
  const { cv } = about;
  const fileName = cv.file.split('/').pop();

  return (
    <Section id="cv" number="06" title="Currículum">
      <div className="resume">
        <div className="resume__icon" aria-hidden="true">
          <span>DOC</span>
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

        <a href={cv.file} download={fileName} className="btn btn--primary resume__btn">
          Descargar CV
        </a>
      </div>
    </Section>
  );
}
