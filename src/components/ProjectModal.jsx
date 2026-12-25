import { ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ProjectModal({ project, onClose }) {
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, label: project.title }];
  const [activeIndex, setActiveIndex] = useState(0);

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

  const currentShot = gallery[activeIndex] || gallery[0];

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
          <img src={currentShot.src} alt={`${project.title} — ${currentShot.label}`} />
        </div>

        {gallery.length > 1 && (
          <div className="modal-gallery" role="tablist" aria-label="Project screenshots">
            {gallery.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`modal-thumb${idx === activeIndex ? ' active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img src={shot.src} alt={shot.label} />
                <span>{shot.label}</span>
              </button>
            ))}
          </div>
        )}

        <div className="modal-content">
          <p className="eyebrow">
            {project.type} · {project.year}
          </p>
          <h3 id="project-modal-title" className="modal-title">
            {project.title}
          </h3>
          <p className="modal-lead">{project.overview}</p>

          <h4 className="modal-subheading">Engineering Highlights</h4>
          <ul className="modal-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="modal-subheading">Key Takeaways</h4>
          <p className="modal-lead">{project.learnings}</p>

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
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Live Demo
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
