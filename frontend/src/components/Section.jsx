export default function Section({ id, number, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2 className="section__title">
          <span className="mono accent">{number}.</span> {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
