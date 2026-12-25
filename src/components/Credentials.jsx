import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { CREDENTIALS } from '../data/portfolioData.js';

const FILTERS = [
  { id: 'All', label: `All (${CREDENTIALS.length})` },
  {
    id: 'Certification',
    label: `Certifications (${CREDENTIALS.filter((c) => c.kind === 'Certification').length})`,
  },
  {
    id: 'Workshop & Event',
    label: `Workshops & Events (${
      CREDENTIALS.filter((c) => c.kind === 'Workshop & Event').length
    })`,
  },
];

export default function Credentials() {
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState(null);

  const visible =
    filter === 'All' ? CREDENTIALS : CREDENTIALS.filter((item) => item.kind === filter);

  return (
    <section id="credentials" className="section" aria-labelledby="credentials-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Credentials &amp; Learning</p>
            <h2 id="credentials-heading" className="section-title">
              Certifications &amp; workshops
            </h2>
            <p className="section-subtitle">
              Select any card to preview completed coursework, simulation tasks, or event details.
            </p>
          </div>

          <div
            className="filter-tabs no-print"
            role="tablist"
            aria-label="Filter certifications and workshops"
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`cred-filter-${item.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                aria-selected={filter === item.id}
                className={`filter-tab${filter === item.id ? ' active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="credentials-grid">
          {visible.map((item) => {
            const isOpen = openId === item.id;
            const isHonors = item.highlight.includes('Grade "S"');
            return (
              <article key={item.id} className="cred-card">
                <button
                  type="button"
                  id={`cred-toggle-${item.id}`}
                  className="cred-card-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <div className="cred-card-top">
                    <span className="cred-date">{item.date}</span>
                    <span className={isHonors ? 'badge-honors' : 'mono-tag'}>
                      {item.highlight}
                    </span>
                  </div>

                  <span className="cred-title">{item.title}</span>
                  <span className="cred-issuer">{item.issuer}</span>

                  <div className="cred-card-footer">
                    <span>{isOpen ? 'Hide details' : 'Preview details'}</span>
                    <ChevronDown
                      size={16}
                      className={`cred-chevron${isOpen ? ' open' : ''}`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="cred-detail">
                    <p style={{ margin: 0 }}>{item.summary}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
