import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          id="close-project-modal"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div className="modal-hero">
          <img src={project.image} alt={project.imageAlt} />
        </div>

        <div className="modal-content">
          <p className="eyebrow">
            {project.type} · {project.year}
          </p>
          <h3 id="project-modal-title" className="modal-title">
            {project.title}
          </h3>
          <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>{project.overview}</p>

          <h4 className="modal-subheading">Engineering Highlights</h4>
          <ul className="modal-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="modal-subheading">Key Takeaways</h4>
          <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>{project.learnings}</p>

          <h4 className="modal-subheading">Technology Stack</h4>
          <div className="project-stack" style={{ marginBottom: 0 }}>
            {project.stack.map((tech) => (
              <span key={tech} className="mono-tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                {project.repoLabel || 'Open GitHub Repository'}
                <ExternalLink size={15} />
              </a>
            )}
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
