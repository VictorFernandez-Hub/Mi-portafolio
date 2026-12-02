import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useFetch } from './hooks/useFetch.js';
import { api } from './services/api.js';

export default function App() {
  const { data: profile, loading, error } = useFetch(api.getProfile);

  if (loading) {
    return (
      <div className="screen-center">
        <span className="loader" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="screen-center">
        <p className="mono">No se pudo cargar el perfil: {error}</p>
        <p className="muted">Verifica que el API Gateway y los servicios estén encendidos.</p>
      </div>
    );
  }

  const { about, experience, education, certifications, skills } = profile;

  return (
    <>
      <Navbar name={about.shortName} />
      <main>
        <Hero about={about} />
        <About about={about} />
        <Experience items={experience} />
        <Projects />
        <Skills groups={skills} />
        <Education education={education} certifications={certifications} />
        {about.cv && <Resume about={about} />}
        <Contact about={about} />
      </main>
      <Footer name={about.name} socials={about.socials} />
    </>
  );
}
