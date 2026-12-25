import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData.js';
import GradeChart from './GradeChart.jsx';

const TABS = [
  { id: 'education', label: 'Education & Grades' },
  { id: 'skills', label: 'Skills & Stack' },
  { id: 'experience', label: 'Experience' },
];

export default function Resume() {
  const [activeTab, setActiveTab] = useState('education');
  const [expandedEdu, setExpandedEdu] = useState({ btech: true, diploma: false });

  const toggleEdu = (id) => {
    setExpandedEdu((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="resume" className="section section-alt" aria-labelledby="resume-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Interactive Resume</p>
            <h2 id="resume-heading" className="section-title">
              Education, skills &amp; training
            </h2>
            <p className="section-subtitle">
              Verified academic progression, core technical capabilities, and hands-on industrial
              training — structured for fast recruiter review.
            </p>
          </div>

          <button
            type="button"
            id="resume-print-btn"
            className="btn btn-secondary no-print"
            onClick={() => window.print()}
          >
            <FileText size={16} />
            Print / Save PDF
          </button>
        </div>

        <div className="resume-controls no-print">
          <div className="filter-tabs" role="tablist" aria-label="Resume sections">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`resume-tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                className={`filter-tab${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'education' && (
          <div className="timeline" role="tabpanel" aria-labelledby="resume-tab-education">
            {EDUCATION.map((edu) => {
              const hasSemesters = edu.semesters && edu.semesters.length > 0;
              const isOpen = Boolean(expandedEdu[edu.id]);

              return (
                <div key={edu.id} className="timeline-item">
                <article className="edu-item">
                  <div className="edu-top">
                    <div>
                      <p className="edu-period">{edu.period}</p>
                      <h3 className="edu-degree">{edu.degree}</h3>
                      <p className="edu-spec">{edu.specialization}</p>
                      <p className="edu-inst">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>

                    <div className="edu-metric">
                      <span className="edu-metric-label">{edu.metricLabel}</span>
                      <span className="edu-metric-value">{edu.metricValue}</span>
                      <span className="edu-metric-sub">{edu.metricSub}</span>
                    </div>
                  </div>

                  <ul className="edu-highlights">
                    {edu.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  {hasSemesters && (
                    <>
                      <div className="edu-expand-bar no-print">
                        <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          {edu.semesters.length} verified semester records (private identifiers
                          omitted)
                        </span>
                        <button
                          type="button"
                          id={`toggle-semesters-${edu.id}`}
                          className="text-link"
                          aria-expanded={isOpen}
                          onClick={() => toggleEdu(edu.id)}
                        >
                          {isOpen ? 'Hide breakdown' : 'Inspect semester breakdown'}
                          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="semester-panel">
                          <GradeChart
                            semesters={edu.semesters}
                            unit={edu.chartUnit}
                            max={edu.chartMax}
                          />

                          <div className="table-scroll">
                            <table className="grade-table">
                              <thead>
                                <tr>
                                  <th>Term</th>
                                  <th>Exam</th>
                                  <th>{edu.chartUnit}</th>
                                  <th>Credits</th>
                                  <th>Result</th>
                                  <th>Notable Subjects</th>
                                </tr>
                              </thead>
                              <tbody>
                                {edu.semesters.map((sem) => (
                                  <tr key={sem.term}>
                                    <td>{sem.term}</td>
                                    <td>{sem.exam}</td>
                                    <td className="num">{sem.displayScore}</td>
                                    <td className="num">{sem.credits}</td>
                                    <td>{sem.status}</td>
                                    <td>{sem.note}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </article>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="skills-grid" role="tabpanel" aria-labelledby="resume-tab-skills">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="skill-group">
                <h3 className="skill-group-title">{group.category}</h3>
                <p className="skill-group-desc">{group.description}</p>
                <div className="skill-list">
                  {group.items.map((item) => (
                    <div key={item.name} className="skill-row">
                      <span className="skill-name">{item.name}</span>
                      <span className="skill-detail">{item.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="timeline" role="tabpanel" aria-labelledby="resume-tab-experience">
            {EXPERIENCE.map((exp) => (
              <div key={exp.organization} className="timeline-item">
              <article className="edu-item">
                <div className="edu-top">
                  <div>
                    <p className="edu-period">
                      {exp.period} · {exp.duration}
                    </p>
                    <h3 className="edu-degree">{exp.role}</h3>
                    <p className="edu-spec">{exp.organization}</p>
                    <p className="edu-inst">{exp.location}</p>
                  </div>
                  <div className="edu-metric">
                    <span className="edu-metric-label">Duration</span>
                    <span className="edu-metric-value">{exp.duration}</span>
                    <span className="edu-metric-sub">{exp.issued}</span>
                  </div>
                </div>

                <p style={{ margin: '1rem 0 0', color: 'var(--text-secondary)' }}>
                  {exp.description}
                </p>
                <ul className="edu-highlights">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
              </div>
            ))}
          </div>
        )}

        {/* Ensure printed PDF always includes Skills & Experience regardless of active tab */}
        <div className="print-only" style={{ marginTop: '18pt' }}>
          {activeTab !== 'education' && (
            <div style={{ marginBottom: '14pt' }}>
              <h3 className="edu-degree" style={{ marginBottom: '6pt' }}>Education</h3>
              {EDUCATION.map((edu) => (
                <p key={edu.id} style={{ margin: '0 0 6pt' }}>
                  <strong>{edu.degree}</strong> — {edu.institution} ({edu.period}) · {edu.metricLabel}: {edu.metricValue}
                </p>
              ))}
            </div>
          )}
          {activeTab !== 'skills' && (
            <div style={{ marginBottom: '14pt' }}>
              <h3 className="edu-degree" style={{ marginBottom: '6pt' }}>Technical Skills</h3>
              {SKILL_GROUPS.map((group) => (
                <p key={group.category} style={{ margin: '0 0 4pt' }}>
                  <strong>{group.category}:</strong> {group.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          )}
          {activeTab !== 'experience' && (
            <div>
              <h3 className="edu-degree" style={{ marginBottom: '6pt' }}>Experience &amp; Industrial Training</h3>
              {EXPERIENCE.map((exp) => (
                <p key={exp.organization} style={{ margin: '0 0 4pt' }}>
                  <strong>{exp.role}</strong> — {exp.organization} ({exp.period}, {exp.duration}). {exp.description}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
