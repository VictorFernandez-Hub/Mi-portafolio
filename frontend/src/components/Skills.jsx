import Section from './Section.jsx';

export default function Skills({ groups }) {
  return (
    <Section id="habilidades" number="04" title="Habilidades técnicas">
      <div className="skills">
        {groups.map((group) => (
          <div key={group.category} className="skills__group">
            <h3 className="mono">{group.category}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
