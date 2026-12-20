import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profile';
import { scrollToSection } from '../utils/scrollToSection';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a
              href="#home"
              className="brand-logo"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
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
            <p className="footer-brand-desc">
              {PROFILE.fullName} — {PROFILE.title} &amp; {PROFILE.academicLevel} in{' '}
              {PROFILE.department} at {PROFILE.university}.
            </p>
          </div>

          <nav aria-label="Footer Navigation">
            <ul className="footer-nav" role="list">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${PROFILE.email}`}
              className="icon-btn"
              aria-label="Send email"
              title={PROFILE.email}
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </span>
          <span>Built with React.js &amp; Vite</span>
        </div>
      </div>
    </footer>
  );
}
