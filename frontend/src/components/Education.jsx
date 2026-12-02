import Section from './Section.jsx';

export default function Education({ education, certifications }) {
  return (
    <Section id="formacion" number="05" title="Formación y certificaciones">
      <div className="education">
        <div>
          <h3 className="education__subtitle mono">Formación académica</h3>
          {education.map((item) => (
            <div key={item.institution} className="card">
              <h4>{item.degree}</h4>
              <p>{item.institution}</p>
              <span className="mono muted">{item.period}</span>
            </div>
          ))}
        </div>

        <div>
          <h3 className="education__subtitle mono">Certificaciones</h3>
          {certifications.map((cert) => (
            <div key={cert.name} className="card">
              <h4>{cert.name}</h4>
              <p>{cert.issuer}</p>
              <span className="mono muted">
                {cert.hours} horas · {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
