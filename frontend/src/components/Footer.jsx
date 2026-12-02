export default function Footer({ name, socials }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="mono muted">
          © {year} {name}
        </p>
        <div className="footer__links">
          {socials.github && (
            <a href={socials.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {socials.linkedin && (
            <a href={socials.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
