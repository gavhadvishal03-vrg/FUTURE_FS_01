import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData.js';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons.jsx';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot spam field
};

function validate(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.subject.trim() || form.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { kind: 'success' | 'demo' | 'error', text, draft }
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      setCopiedKey('');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const draftSummary = `Subject: ${form.subject.trim()}\nFrom: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    const web3formsKey = (import.meta.env.VITE_WEB3FORMS_KEY || PROFILE.web3formsKey || '').trim();

    try {
      if (web3formsKey) {
        const w3fResponse = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: `[Portfolio] ${form.subject.trim()}`,
            message: form.message.trim(),
            from_name: 'Vishal Gavhad Portfolio',
            botcheck: form.website,
          }),
        });

        const w3fData = await w3fResponse.json();
        if (!w3fResponse.ok || !w3fData.success) {
          setStatus({
            kind: 'error',
            text: w3fData.message || 'Could not send your message. Please try again or reach out on LinkedIn.',
          });
        } else {
          setStatus({
            kind: 'success',
            text: 'Thank you — your message has been sent. I will get back to you soon.',
            draft: draftSummary,
          });
          setForm(INITIAL_FORM);
        }
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_HOST');
      }

      const data = await response.json();
      if (!response.ok) {
        setStatus({
          kind: 'error',
          text: data.error || 'Could not submit your message. Please try again.',
        });
      } else {
        const emailed = Boolean(data.emailSent);
        setStatus({
          kind: 'success',
          text: emailed
            ? 'Thank you — your message was saved and sent via email notification.'
            : 'Thank you — your message was received and saved by the portfolio backend. (Configure SMTP in .env to also send email alerts.)',
          draft: draftSummary,
        });
        setForm(INITIAL_FORM);
      }
    } catch {
      // Static preview or backend offline: be transparent and save locally in browser demo storage
      try {
        const key = 'vg_portfolio_demo_messages';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.unshift({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
      } catch {
        // Ignore storage errors in restricted contexts
      }

      setStatus({
        kind: 'demo',
        text: 'This view is running without the optional Node.js contact backend, so your message was saved only in this browser preview — no email was sent. You can copy it below and reach out on LinkedIn.',
        draft: draftSummary,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="contact-info-col">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s connect about roles or projects
          </h2>
          <p className="section-subtitle">
            Open to software development internships, full-stack web projects, and graduate
            opportunities ahead of July 2027.
          </p>

          <div className="channel-list">
            <div className="channel-row">
              <div className="channel-info">
                <span className="channel-icon-box">
                  <LinkedInIcon size={18} />
                </span>
                <div className="channel-text">
                  <span className="channel-label">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {PROFILE.linkedinHandle}
                  </a>
                </div>
              </div>
              <button
                type="button"
                id="copy-linkedin"
                className="icon-btn no-print"
                aria-label="Copy LinkedIn URL"
                onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
              >
                {copiedKey === 'linkedin' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <div className="channel-row">
              <div className="channel-info">
                <span className="channel-icon-box">
                  <GitHubIcon size={18} />
                </span>
                <div className="channel-text">
                  <span className="channel-label">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-value"
                  >
                    {PROFILE.githubHandle}
                  </a>
                </div>
              </div>
              <button
                type="button"
                id="copy-github"
                className="icon-btn no-print"
                aria-label="Copy GitHub URL"
                onClick={() => handleCopy('github', PROFILE.githubUrl)}
              >
                {copiedKey === 'github' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            {PROFILE.instagramUrl && (
              <div className="channel-row">
                <div className="channel-info">
                  <span className="channel-icon-box">
                    <InstagramIcon size={18} />
                  </span>
                  <div className="channel-text">
                    <span className="channel-label">Instagram</span>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-value"
                    >
                      {PROFILE.instagramHandle}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  id="copy-instagram"
                  className="icon-btn no-print"
                  aria-label="Copy Instagram URL"
                  onClick={() => handleCopy('instagram', PROFILE.instagramUrl)}
                >
                  {copiedKey === 'instagram' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>
            )}

            {PROFILE.email && (
              <div className="channel-row">
                <div className="channel-info">
                  <span className="channel-icon-box">
                    <Mail size={18} />
                  </span>
                  <div className="channel-text">
                    <span className="channel-label">Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="channel-value">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  id="copy-email"
                  className="icon-btn no-print"
                  aria-label="Copy email address"
                  onClick={() => handleCopy('email', PROFILE.email)}
                >
                  {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>
            )}

            <div className="channel-row">
              <div className="channel-info">
                <span className="channel-icon-box">
                  <MapPin size={18} />
                </span>
                <div className="channel-text">
                  <span className="channel-label">Location</span>
                  <span className="channel-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="contact-note">
            Prefer direct outreach? Connect on LinkedIn or send a note here — messages are delivered
            straight to my inbox.
          </p>
        </div>

        <form className="contact-form no-print" onSubmit={handleSubmit} noValidate>
          <div className="form-row-2">
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Recruiter or collaborator"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Internship opportunity / Project inquiry"
              value={form.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
            />
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Share a quick note about the role, project, or timeline."
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          {/* Honeypot field to filter automated bots */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            id="contact-submit"
            className="btn btn-primary"
            disabled={submitting}
            style={{ width: '100%' }}
          >
            <Send size={16} />
            {submitting ? 'Sending message…' : 'Send Message'}
          </button>

          {status && (
            <div
              id="contact-status"
              role="status"
              className={`form-status ${status.kind}`}
            >
              <span>{status.text}</span>
              {status.draft && status.kind === 'demo' && (
                <div className="status-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                    onClick={() => handleCopy('draft', status.draft)}
                  >
                    {copiedKey === 'draft' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedKey === 'draft' ? 'Copied' : 'Copy Message'}
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                  >
                    <LinkedInIcon size={14} />
                    Message on LinkedIn
                  </a>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
