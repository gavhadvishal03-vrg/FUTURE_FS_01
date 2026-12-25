import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import { PROFILE, SNAPSHOT_METRICS } from '../data/portfolioData.js';
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx';

export default function Hero() {
  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="availability-pill">
            <span className="availability-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>

          <h1 className="hero-title">
            Hi, I&apos;m{' '}
            <span className="hero-highlight">Vishal Rajendra Gavhad</span>
          </h1>

          <p className="hero-role">
            {PROFILE.role} · {PROFILE.tagline}
          </p>

          <p className="hero-bio">{PROFILE.bio}</p>

          <div className="hero-actions no-print">
            <a href="#projects" id="hero-view-projects" className="btn btn-primary">
              View Projects
              <ArrowDownRight size={17} />
            </a>
            <button
              type="button"
              id="hero-print-resume"
              className="btn btn-secondary"
              onClick={handlePrintResume}
            >
              <FileText size={16} />
              Download Resume PDF
            </button>
          </div>

          <div className="hero-links">
            <span className="meta-link">
              <MapPin size={15} aria-hidden="true" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
              id="hero-github-link"
            >
              <GitHubIcon size={15} />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
              id="hero-linkedin-link"
            >
              <LinkedInIcon size={15} />
              LinkedIn
            </a>
          </div>
        </div>

        <aside className="hero-visual-card" aria-label="Workspace and academic snapshot">
          <div className="hero-visual-media">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-workspace.jpg`}
              alt="Clean minimal software engineering desk representing Vishal Gavhad's workspace"
            />
          </div>

          <div className="hero-stats-grid">
            {SNAPSHOT_METRICS.map((item) => (
              <div key={item.label} className="hero-stat-cell">
                <span className="hero-stat-value">{item.value}</span>
                <span className="hero-stat-label">{item.label}</span>
                <span className="hero-stat-note">{item.note}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
