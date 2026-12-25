import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NOTES } from '../data/portfolioData.js';

export default function Notes() {
  const [activeNote, setActiveNote] = useState(null);

  useEffect(() => {
    if (!activeNote) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveNote(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeNote]);

  return (
    <section
      id="notes"
      className="section section-alt notes-section"
      aria-labelledby="notes-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Journal</p>
            <h2 id="notes-heading" className="section-title">
              Short engineering notes
            </h2>
            <p className="section-subtitle">
              Practical reflections from campus projects, hands-on lab courses, and industrial web
              training.
            </p>
          </div>
        </div>

        <div className="notes-grid">
          {NOTES.map((note, idx) => (
            <button
              key={note.id}
              type="button"
              id={`open-note-${note.id}`}
              className="note-card"
              onClick={() => setActiveNote(note)}
            >
              <div className="note-index">
                <span>NOTE {String(idx + 1).padStart(2, '0')} · {note.date}</span>
                <span className="mono-tag">{note.tag}</span>
              </div>
              <h3 className="note-title">{note.title}</h3>
              <p className="note-excerpt">{note.excerpt}</p>
              <span className="text-link">
                Read note
                <ArrowUpRight size={15} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeNote && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveNote(null);
          }}
        >
          <article className="modal-panel">
            <button
              type="button"
              id="close-note-modal"
              className="modal-close"
              onClick={() => setActiveNote(null)}
              aria-label="Close note"
            >
              <X size={18} />
            </button>

            <div className="modal-content">
              <p className="eyebrow">
                {activeNote.tag} · {activeNote.date} · {activeNote.readTime}
              </p>
              <h3 id="note-modal-title" className="modal-title">
                {activeNote.title}
              </h3>
              <div className="note-body">
                {activeNote.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveNote(null)}
                >
                  Close Note
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
