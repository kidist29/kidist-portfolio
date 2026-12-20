import React from 'react';
import { Code2, Database, GitBranch, Layers, Terminal } from 'lucide-react';

function TechLogo({ skillId }) {
  switch (skillId) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="#E34F26" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
          <path fill="#FFFFFF" d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.8l-.6 5.5L12 18.6l-3.4-1.1-.2-2.3h2.3l.1 1 1.2.4 1.3-.4.2-2.2H8L7.5 7.5z" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="#1572B6" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
          <path fill="#FFFFFF" d="M7.5 7.5h9l-.3 2.3H10l.2 2h5.7l-.6 5.4L12 18.4l-3.4-1-.2-2.2h2.3l.1.9 1.2.4 1.2-.4.2-2.1H8l-.5-6.5z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M10.8 16.8c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .7-.2.7-.8v-4.4h1.5v4.3zm5.8.2c0 1.3-.9 2-2.4 2-1.2 0-2-.5-2.5-1.3l1.2-.8c.3.5.7.8 1.3.8.6 0 .9-.2.9-.6 0-.4-.3-.6-1.1-.9l-.5-.2c-1.2-.5-1.8-1.1-1.8-2.2 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.1 1.1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.2-.7.6 0 .4.3.6 1 .9l.5.2c1.4.5 2 1.1 2 2.2z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
            fill="#FFFFFF"
          >
            PHP
          </text>
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M7 14.5h8.5a2.5 2.5 0 0 0 2.5-2.5v-.5H16m-9 3v1a3.5 3.5 0 0 0 3.5 3.5h2a3.5 3.5 0 0 0 3.5-3.5v-1H7z"
            stroke="#F89820"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 9.5c0-1.2 1.4-1.6 1.4-2.8M13.2 9.5c0-1.2 1.4-1.6 1.4-2.8" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9L12 3z"
            fill="#6DB33F"
            fillOpacity="0.2"
            stroke="#6DB33F"
            strokeWidth="1.7"
          />
          <path d="M12 7v5m0 0l3.5 2" stroke="#6DB33F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return <Database size={18} color="#38BDF8" aria-hidden="true" />;
    case 'postgresql':
      return <Database size={18} color="#60A5FA" aria-hidden="true" />;
    case 'git':
      return <GitBranch size={18} color="#F05032" aria-hidden="true" />;
    case 'github':
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case 'vscode':
      return <Code2 size={18} color="#3B82F6" aria-hidden="true" />;
    case 'intellij':
      return <Terminal size={18} color="#A855F7" aria-hidden="true" />;
    default:
      return <Layers size={18} aria-hidden="true" />;
  }
}

export default function SkillCard({ skill }) {
  return (
    <div className="skill-item-card">
      <div className="skill-tech-icon">
        <TechLogo skillId={skill.id} />
      </div>
      <div>
        <div className="skill-tech-name">{skill.name}</div>
        <div className="skill-tech-role">{skill.role}</div>
      </div>
    </div>
  );
}
