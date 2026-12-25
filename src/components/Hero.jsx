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
        <div>
          <p className="hero-kicker">{PROFILE.availability}</p>
          <h1 className="hero-title">
            Vishal Rajendra <em>Gavhad</em>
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
              Save Resume PDF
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

        <aside className="snapshot-ledger" aria-label="Academic and training snapshot">
          <h2 className="ledger-heading">Profile Snapshot</h2>
          {SNAPSHOT_METRICS.map((item) => (
            <div key={item.label} className="ledger-row">
              <div>
                <span className="ledger-label">{item.label}</span>
                <span className="ledger-note">{item.note}</span>
              </div>
              <span className="ledger-value">{item.value}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
