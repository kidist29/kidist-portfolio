import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Terminal,
} from 'lucide-react';
import profilePhoto from '../assets/images/kidist-profile.png';
import { PROFILE } from '../data/profile';
import { scrollToSection } from '../utils/scrollToSection';

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.animatedFocusAreas[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrases = PROFILE.animatedFocusAreas;
    const current = phrases[phraseIndex];

    const delay = isDeleting
      ? 35
      : charCount === current.length
        ? 1900
        : 60;

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex]);

  const typedText = PROFILE.animatedFocusAreas[phraseIndex].slice(0, charCount);

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-status-pill">
              <span className="status-pulse" aria-hidden="true" />
              <span>Seeking {PROFILE.careerGoal}</span>
            </div>

            <h1 id="hero-heading" className="hero-heading">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.fullName}</span>.
            </h1>

            <div className="hero-role-row">
              <p className="hero-role-title">{PROFILE.title}</p>
              <div className="hero-animated-chip" aria-live="polite">
                <Terminal size={14} aria-hidden="true" />
                <span>{typedText}</span>
                <span className="typing-caret" aria-hidden="true" />
              </div>
            </div>

            <p className="hero-description">{PROFILE.heroDescription}</p>
            <p className="hero-intro">{PROFILE.introduction}</p>

            <div className="hero-cta-row">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
              >
                <span>View My Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                <Mail size={17} aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="btn btn-outline"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Github size={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Linkedin size={17} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <GraduationCap size={16} aria-hidden="true" />
                <span>{PROFILE.university}</span>
              </span>
              <span className="hero-meta-item">
                <MapPin size={16} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <a href={`mailto:${PROFILE.email}`} className="hero-meta-item hero-meta-link">
                <Mail size={16} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <aside className="profile-card glass-card" aria-label="Developer Profile Summary">
              <div className="profile-avatar-wrap">
                <div className="profile-avatar-ring" aria-hidden="true" />
                <div className="profile-avatar-inner">
                  <img
                    src={profilePhoto}
                    alt="Kidist Tilahun"
                    className="profile-photo"
                    width="210"
                    height="210"
                  />
                </div>
              </div>

              <h2 className="profile-card-name">{PROFILE.fullName}</h2>
              <p className="profile-card-sub">
                {PROFILE.title} &middot; {PROFILE.academicLevel}
              </p>

              <div className="profile-facts">
                <div className="profile-fact-row">
                  <GraduationCap size={17} className="profile-fact-icon" aria-hidden="true" />
                  <span>
                    {PROFILE.department}, {PROFILE.university}
                  </span>
                </div>
                <div className="profile-fact-row">
                  <Briefcase size={17} className="profile-fact-icon" aria-hidden="true" />
                  <span>Goal: {PROFILE.careerGoal}</span>
                </div>
                <div className="profile-fact-row">
                  <MapPin size={17} className="profile-fact-icon" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
