import { useMemo, useState } from 'react';
import Section from './Section.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { api } from '../services/api.js';

export default function Projects() {
  const { data: projects, loading, error } = useFetch(api.getProjects);
  const [filter, setFilter] = useState('Todos');

  const techs = useMemo(() => {
    if (!projects) return [];
    const all = projects.flatMap((p) => p.stack);
    return ['Todos', ...new Set(all)];
  }, [projects]);

  const visible = useMemo(() => {
    if (!projects) return [];
    if (filter === 'Todos') return projects;
    return projects.filter((p) => p.stack.includes(filter));
  }, [projects, filter]);

  return (
    <Section id="proyectos" number="03" title="Proyectos">
      {loading && <span className="loader" />}
      {error && <p className="muted">No se pudieron cargar los proyectos.</p>}

      {projects && (
        <>
          <div className="filters">
            {techs.map((tech) => (
              <button
                key={tech}
                className={`filter ${filter === tech ? 'is-active' : ''}`}
                onClick={() => setFilter(tech)}
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="projects">
            {visible.map((project) => (
              <article
                key={project.id}
                className={`project ${project.featured ? 'project--featured' : ''}`}
              >
                <div className="project__top">
                  <span className="mono muted">{project.year}</span>
                  <span className="project__status">{project.status}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.summary}</p>

                <ul className="project__highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <ul className="tags tags--small">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.repo || project.demo) && (
                  <div className="project__links">
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        Código →
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Demo →
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
