import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData.js';
import ProjectModal from './ProjectModal.jsx';

const CATEGORIES = ['All', 'Web & AI', 'Java', 'Python'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 id="projects-heading" className="section-title">
              Projects built for real workflows
            </h2>
            <p className="section-subtitle">
              From a team-built campus web portal with an AI chatbot to core Java and Python
              software applications.
            </p>
          </div>

          <div
            className="filter-tabs no-print"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                id={`project-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                aria-selected={activeCategory === category}
                className={`filter-tab${activeCategory === category ? ' active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, idx) => (
            <article key={project.id} className="project-card">
              <div className="project-media">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span className="project-index-badge" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-stack" aria-label="Technologies used">
                  {project.stack.map((tech) => (
                    <span key={tech} className="mono-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer no-print">
                  <button
                    type="button"
                    id={`open-project-${project.id}`}
                    className="text-link"
                    onClick={() => setSelectedProject(project)}
                  >
                    Case details
                    <ArrowUpRight size={15} />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link text-link-muted"
                    >
                      {project.repoLabel || 'Source Code'}
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
