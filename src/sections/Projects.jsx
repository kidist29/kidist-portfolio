import React from 'react';
import { FolderGit2 } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} aria-hidden="true" />
            <span>Featured Projects</span>
          </span>
          <h2 id="projects-heading" className="section-title">
            Selected Projects
          </h2>
          <p className="section-subtitle">
            Explore two deployed PHP and MySQL applications, alongside an academic Java and Spring Boot project.
          </p>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
