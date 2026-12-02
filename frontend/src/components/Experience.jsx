import Section from './Section.jsx';

export default function Experience({ items }) {
  return (
    <Section id="experiencia" number="02" title="Experiencia">
      <ol className="timeline">
        {items.map((job) => (
          <li key={job.id} className="timeline__item">
            <div className="timeline__head">
              <h3>
                {job.role} <span className="accent">@ {job.company}</span>
              </h3>
              <span className="mono muted">{job.period}</span>
            </div>

            <ul className="timeline__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="tags tags--small">
              {job.stack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
