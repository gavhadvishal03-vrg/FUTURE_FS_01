# Vishal Rajendra Gavhad — Personal Professional Portfolio (`FUTURE_FS_01`)

Built for **Future Interns — Full Stack Web Development (Task 1, 2026)**.  
A clean, responsive, SEO-ready personal portfolio website featuring verified academic milestones, projects, industrial web training, certifications, engineering notes, dark/light theme support, print-ready resume formatting, and an optional Node.js/Express contact API with SMTP email notification support.

## Key Features

- **Editorial Responsive UI**: Custom Vanilla CSS design system with warm alabaster light mode, rich graphite dark mode, fluid typography (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), and smooth responsive layouts for mobile, tablet, and desktop.
- **Projects Showcase & Case-Study Modals**: Category filtering (`All`, `Web & AI`, `Java`, `Python`) with bespoke project artwork and accessible modals supporting `Escape` dismissal.
- **Interactive Resume**:
  - **Education & Grades**: Expandable B.Tech CSE (MGM University) and Diploma (Government Polytechnic, Ambad) semester breakdowns paired with interactive SVG progression charts.
  - **Skills & Stack**: Structured index across Programming Languages, Web & Databases, Tools & Engineering, and AI/Security/Emerging Tech.
  - **Experience**: 6-week Website Development industrial training at Ekatta Innovators LLP (2022).
  - **Print / Save PDF**: Tailored `@media print` stylesheet for recruiter-friendly resume output.
- **Credentials Ledger**: Filterable list covering 7 verified certifications and 5 workshops/events with expandable details.
- **Engineering Notes**: Minimal journal section opening readable articles inside an accessible modal.
- **Full-Stack Contact Workflow**:
  - Frontend validation, honeypot spam protection, copy-to-clipboard profile buttons.
  - Optional Express endpoint (`POST /api/contact`) with rate limiting, local JSON persistence (`server/data/messages.json`, git-ignored), and optional Nodemailer SMTP email alerts.
  - Transparent static-preview fallback if hosted without a backend (never falsely claims an email was sent).
- **SEO Ready**: Semantic HTML5 structure, descriptive `<title>` & meta description, Open Graph / Twitter Card tags, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- **Privacy First**: Academic highlights are included without exposing sensitive private identifiers (PRN, ABC ID, enrollment numbers, seat numbers, date of birth, or raw scanned documents).

## Tech Stack

- **Frontend**: React, Vite, Vanilla CSS, Lucide React
- **Backend (Optional)**: Node.js, Express, CORS, Dotenv, Nodemailer
- **Storage**: Local JSON file (`server/data/messages.json`) — easily swapped for MongoDB or MySQL

## Folder Structure

```text
FUTURE_FS_01/
├── public/
│   ├── images/          # Project editorial artwork
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── server/
│   └── index.js         # Optional Express contact API + SPA static server
├── src/
│   ├── components/      # Header, Hero, Projects, ProjectModal, Resume, GradeChart, Credentials, Notes, Contact, Footer
│   ├── data/
│   │   └── portfolioData.js  # Single source of truth for all content
│   ├── styles/
│   │   └── index.css    # Complete Vanilla CSS design system + print stylesheet
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
└── vite.config.js
```

## Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Run frontend only (Vite dev server)
npm run dev

# 3. OR run frontend + Express contact API together
npm run dev:full

# 4. Build and serve production bundle via Express on http://localhost:5000
npm start
```

### Configuring Optional Email Notifications

1. Copy `.env.example` to `.env`.
2. Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` (for Gmail, use an App Password).
3. Restart `npm run server` (or `npm start`). Submissions will be stored in `server/data/messages.json` and emailed automatically.

### Customizing Personal Content

Edit **`src/data/portfolioData.js`** to:
- Add your public email address in `PROFILE.email` (automatically displays in the Contact section).
- Update GitHub/LinkedIn links, projects, certifications, or engineering notes.
- Update `public/sitemap.xml` and `public/robots.txt` with your final deployed URL.

## Deployment Options

- **Frontend-only (Static)**: Push to GitHub and deploy with **Vercel**, **Netlify**, or **GitHub Pages** (`npm run build`, publish `dist/`). Note: set `base` in `vite.config.js` if deploying to a GitHub Pages subpath (`/FUTURE_FS_01/`).
- **Full-stack (Frontend + Contact API)**: Deploy as a Node web service on **Render**, **Railway**, or **Cloud Run** using build command `npm run build` and start command `node server/index.js` with SMTP env vars configured.

## Publishing to GitHub (`FUTURE_FS_01`)

```bash
git remote add origin https://github.com/gavhadvishal03-vrg/FUTURE_FS_01.git
git branch -M main
git push -u origin main
```

---

Created by **Vishal Rajendra Gavhad** · Chhatrapati Sambhajinagar, Maharashtra.
