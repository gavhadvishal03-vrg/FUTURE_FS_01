import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container footer-inner">
        <div>
          © 2026 {PROFILE.fullName} · {PROFILE.repoName} (Future Interns Task 1)
        </div>

        <div className="footer-links">
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="#top" className="meta-link" id="back-to-top">
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
