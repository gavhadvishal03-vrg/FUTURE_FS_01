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
  const [openId, setOpenId] = useState('cert-ssi-java');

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
              Select any record below to view completed topics, simulation tasks, or recognition
              details.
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

        <div className="credentials-list">
          {visible.map((item) => {
            const isOpen = openId === item.id;
            const isHonors = item.highlight.includes('Grade "S"');
            return (
              <div key={item.id} className="cred-row">
                <button
                  type="button"
                  id={`cred-toggle-${item.id}`}
                  className="cred-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="cred-date">{item.date}</span>
                  <span className="cred-title">{item.title}</span>
                  <span className="cred-issuer">{item.issuer}</span>
                  <span className="cred-right">
                    <span className={isHonors ? 'badge-gold' : 'mono-tag'}>{item.highlight}</span>
                    <ChevronDown
                      size={16}
                      className={`cred-chevron${isOpen ? ' open' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="cred-detail">
                    <p style={{ margin: 0 }}>{item.summary}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
