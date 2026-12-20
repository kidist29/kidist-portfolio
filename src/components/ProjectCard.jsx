import React from 'react';
import { ExternalLink, Github, CheckCircle2, Globe } from 'lucide-react';
import LiveProjectPreview from './LiveProjectPreview';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card glass-card">
      <div className="project-card-top">
        <div>
          <div className="project-badges">
            <span className={`status-badge ${project.isLive ? 'is-live' : 'is-completed'}`}>
              {project.isLive ? (
                <Globe size={13} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={13} aria-hidden="true" />
              )}
              <span>{project.status}</span>
            </span>
            <span className="project-type-pill">{project.type}</span>
          </div>

          <h3 className="project-title">
            {project.name}
            {project.shortName ? ` (${project.shortName})` : ''}
          </h3>
          <p className="project-description">{project.description}</p>
        </div>

        <div className="project-actions-row">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open Live Website</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} aria-hidden="true" />
              <span>{project.githubLabel || 'GitHub'}</span>
            </a>
          )}
        </div>
      </div>

      <div className="tech-badges-row" aria-label="Technologies used">
        {project.technologies.map((tech) => (
          <span key={tech} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      <LiveProjectPreview
        projectName={project.name}
        liveUrl={project.liveUrl}
        previewImage={project.previewImage || null}
        technologies={project.technologies}
        statusLabel={project.status}
      />
    </article>
  );
}
