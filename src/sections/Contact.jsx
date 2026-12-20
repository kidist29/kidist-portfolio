import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  User,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard unavailable; mailto link remains available
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MessageSquare size={14} aria-hidden="true" />
            <span>Contact</span>
          </span>
          <h2 id="contact-heading" className="section-title">
            Get In Touch
          </h2>
          <p className="section-subtitle">
            Interested in discussing a Software Development Internship or web development opportunity?
            Reach out directly through any of the channels below.
          </p>
        </div>

        <aside className="contact-info-card contact-info-standalone glass-card" aria-label="Contact Details">
          <div className="contact-standalone-head">
            <div>
              <h3 className="contact-card-title">Contact Information</h3>
              <p className="contact-card-lead" style={{ marginBottom: 0 }}>
                Available for Software Development Internship opportunities and technical interviews.
              </p>
            </div>
            <div className="contact-quick-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                <Mail size={15} aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="contact-details-grid">
            <div className="contact-detail-item">
              <div className="contact-detail-icon" aria-hidden="true">
                <User size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Name</span>
                <span className="contact-detail-value">{PROFILE.fullName}</span>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon" aria-hidden="true">
                <Mail size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Email</span>
                <div className="contact-email-row">
                  <a href={`mailto:${PROFILE.email}`} className="contact-detail-link">
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className="copy-chip"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon" aria-hidden="true">
                <Phone size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Phone</span>
                <a href={PROFILE.phoneHref} className="contact-detail-link">
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">{PROFILE.location}</span>
              </div>
            </div>

            <div className={`contact-detail-item ${PROFILE.linkedinUrl ? '' : 'contact-detail-wide'}`}>
              <div className="contact-detail-icon" aria-hidden="true">
                <Github size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">GitHub</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-link"
                >
                  {PROFILE.githubUrl}
                </a>
              </div>
            </div>

            {PROFILE.linkedinUrl && (
              <div className="contact-detail-item">
                <div className="contact-detail-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </div>
                <div className="contact-detail-content">
                  <span className="contact-detail-label">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-detail-link"
                  >
                    {PROFILE.linkedinUrl}
                  </a>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
