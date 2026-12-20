import React, { useState, useEffect } from 'react';
import { Download, Menu, X, ChevronRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { NAV_LINKS, PROFILE } from '../data/profile';
import { scrollToSection } from '../utils/scrollToSection';

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className="container nav-inner" aria-label="Primary Navigation">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            KT
          </span>
          <span className="brand-text">
            {PROFILE.brandName}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <ul className="nav-links" role="list">
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                aria-current={activeSection === item.id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFileName}
            className="btn btn-primary nav-cv-btn"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <ul className="mobile-nav-list" role="list">
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                <span>{item.label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer-actions">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFileName}
            className="btn btn-primary btn-sm"
            onClick={() => setMenuOpen(false)}
          >
            <Download size={15} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
