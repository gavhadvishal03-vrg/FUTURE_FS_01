import { useEffect, useState } from 'react';
import Contact from './components/Contact.jsx';
import Credentials from './components/Credentials.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Notes from './components/Notes.jsx';
import Projects from './components/Projects.jsx';
import Resume from './components/Resume.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('vg_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return 'light'; // Default to signature Cream + Black + Orange poster palette
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('vg_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <Marquee />
        <Projects />
        <Resume />
        <Credentials />
        <Notes />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
