import React from 'react';
import { User, GraduationCap, Target, FileText, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={14} aria-hidden="true" />
            <span>About Me</span>
          </span>
          <h2 id="about-heading" className="section-title">
            Engineering Practical Web Applications
          </h2>
          <p className="section-subtitle">
            Academic foundation in Computer Engineering paired with hands-on full-stack software
            development.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative-card glass-card">
            <div>
              <p className="about-lead">
                I am {PROFILE.fullName}, a {PROFILE.academicLevel} in {PROFILE.department} at{' '}
                {PROFILE.university}.
              </p>
              <p className="about-body">
                My primary interest lies in software development and full-stack web application
                engineering. I enjoy designing clean, responsive user interfaces and connecting them
                with reliable backend services and relational databases to solve practical problems.
              </p>
              <p className="about-body">
                Through academic and personal projects using React.js, Java, Spring Boot, PHP,
                MySQL, and PostgreSQL, I focus on writing structured, maintainable code while
                continuously strengthening my engineering fundamentals.
              </p>
            </div>

            <div className="about-actions">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FileText size={17} aria-hidden="true" />
                <span>View CV</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="btn btn-outline"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <div className="about-details-stack">
            <div className="about-info-card glass-card">
              <div className="about-info-head">
                <div className="about-icon-badge" aria-hidden="true">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 className="about-info-title">{PROFILE.university}</h3>
                  <p className="about-info-sub">
                    Bachelor of Science in {PROFILE.department}
                  </p>
                </div>
              </div>
              <p className="about-info-text">
                {PROFILE.academicLevel} based in {PROFILE.location}, building a strong foundation in
                software engineering, algorithms, databases, and web application development.
              </p>
              <div className="about-meta-tags">
                {PROFILE.languages.map((lang) => (
                  <span key={lang.name} className="meta-chip">
                    {lang.name} &mdash; {lang.level}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-info-card glass-card">
              <div className="about-info-head">
                <div className="about-icon-badge is-purple" aria-hidden="true">
                  <Target size={20} />
                </div>
                <div>
                  <h3 className="about-info-title">Internship Objective</h3>
                  <p className="about-info-sub">{PROFILE.careerGoal}</p>
                </div>
              </div>
              <p className="about-info-text">
                Seeking a software development internship where I can apply my technical knowledge,
                collaborate with experienced engineering teams, improve my programming skills, and
                contribute meaningfully to real software projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
