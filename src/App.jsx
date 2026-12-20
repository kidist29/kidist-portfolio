import React from 'react';
import portfolioBg from './assets/images/portfolio-bg.jpg';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_LINKS } from './data/profile';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="app-shell">
      <div className="ambient-canvas" aria-hidden="true">
        <div
          className="ambient-bg-image"
          style={{ backgroundImage: `url(${portfolioBg})` }}
        />
        <div className="ambient-bg-scrim" />
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main id="main-content" className="app-main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
