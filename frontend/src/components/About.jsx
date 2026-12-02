import Section from './Section.jsx';

export default function About({ about }) {
  return (
    <Section id="sobre-mi" number="01" title="Sobre mí">
      <div className="about">
        <p className="about__text">{about.summary}</p>

        <aside className="about__card">
          <h3>Competencias personales</h3>
          <ul className="tags">
            {about.softSkills.map((skill) => (
              <li key={skill} className="tag">
                {skill}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
