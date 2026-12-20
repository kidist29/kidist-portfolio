import React from 'react';
import { Layers, Layout, Server, Database, Wrench } from 'lucide-react';
import SkillCard from '../components/SkillCard';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Technical Skills</span>
          </span>
          <h2 id="skills-heading" className="section-title">
            Technologies &amp; Development Stack
          </h2>
          <p className="section-subtitle">
            Core frontend, backend, database, and tooling technologies I use to build full-stack
            web applications.
          </p>
        </div>

        <div className="skills-categories-grid">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Layers;
            return (
              <div key={category.id} className="skill-category-card glass-card">
                <div className="skill-category-head">
                  <div className="skill-category-title-wrap">
                    <div className={`skill-category-icon is-${category.accent}`} aria-hidden="true">
                      <CategoryIcon size={19} />
                    </div>
                    <div>
                      <h3 className="skill-category-title">{category.title}</h3>
                      <p className="skill-category-desc">{category.description}</p>
                    </div>
                  </div>
                  <span className="skill-count-pill">{category.skills.length}</span>
                </div>

                <div className="skill-items-grid">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
