import React, { useState, useRef, useEffect } from 'react';
import {
  ExternalLink,
  Maximize2,
  Minimize2,
  Expand,
  Shrink,
  RotateCw,
  Lock,
  ShieldAlert,
  Loader2,
  Monitor,
} from 'lucide-react';

export default function LiveProjectPreview({
  projectName,
  liveUrl,
  previewImage = null,
  technologies = [],
  statusLabel = 'Completed',
}) {
  const containerRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [modalFullscreen, setModalFullscreen] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(liveUrl));
  const [embedBlocked, setEmbedBlocked] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const onFsChange = () => {
      setNativeFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (modalFullscreen) setModalFullscreen(false);
        if (expanded && previewImage) setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalFullscreen, expanded, previewImage]);

  const handleToggleFullscreen = async () => {
    const el = containerRef.current;
    if (nativeFullscreen) {
      await document.exitFullscreen().catch(() => {});
      return;
    }
    if (modalFullscreen) {
      setModalFullscreen(false);
      return;
    }
    if (el && el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // Fall back to modal fullscreen if Fullscreen API is unavailable
      }
    }
    setModalFullscreen(true);
  };

  const handleReload = () => {
    setEmbedBlocked(false);
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  const isFullscreenActive = nativeFullscreen || modalFullscreen;
  const addressText = liveUrl || `${projectName} — Academic Project`;

  const showBackdrop = modalFullscreen || (expanded && Boolean(previewImage));

  return (
    <>
      {showBackdrop && (
        <div
          className="preview-backdrop"
          onClick={() => {
            setModalFullscreen(false);
            setExpanded(false);
          }}
          aria-hidden="true"
        />
      )}

      <div
        ref={containerRef}
        className={`live-preview-shell ${expanded ? 'is-expanded' : ''} ${
          modalFullscreen ? 'is-modal-fullscreen' : ''
        } ${expanded && previewImage && !modalFullscreen ? 'is-expanded-modal' : ''}`}
      >
        {/* Browser Chrome Toolbar */}
        <div className="browser-toolbar">
          <div className="browser-dots" aria-hidden="true">
            <span className="browser-dot is-red" />
            <span className="browser-dot is-yellow" />
            <span className="browser-dot is-green" />
          </div>

          <div className="browser-url-bar" title={addressText}>
            {liveUrl ? <Lock size={13} aria-hidden="true" /> : <Monitor size={13} aria-hidden="true" />}
            <span className="browser-url-text">{addressText}</span>
          </div>

          <div className="browser-controls">
            {liveUrl && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleReload}
                aria-label={`Reload live preview for ${projectName}`}
                title="Reload live preview"
              >
                <RotateCw size={14} aria-hidden="true" />
                <span>Reload</span>
              </button>
            )}

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setExpanded((prev) => !prev)}
              aria-pressed={expanded}
            >
              {expanded ? (
                <>
                  <Shrink size={14} aria-hidden="true" />
                  <span>Compact Preview</span>
                </>
              ) : (
                <>
                  <Expand size={14} aria-hidden="true" />
                  <span>Expand Preview</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleToggleFullscreen}
              aria-pressed={isFullscreenActive}
            >
              {isFullscreenActive ? (
                <>
                  <Minimize2 size={14} aria-hidden="true" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 size={14} aria-hidden="true" />
                  <span>Fullscreen</span>
                </>
              )}
            </button>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Open Live Website</span>
              </a>
            )}
          </div>
        </div>

        {/* InfinityFree may block iframe embedding. Show a clear preview card and open the real site in a new tab. */}
        {liveUrl ? (
          <div className="preview-blocked-fallback">
            <div className="preview-blocked-icon">
              <ShieldAlert size={26} aria-hidden="true" />
            </div>
            <div>
              <h4 style={{ marginBottom: '6px' }}>Open the live project to explore it</h4>
              <p style={{ maxWidth: '620px', marginBottom: '0' }}>
                This hosting service does not allow the website to be displayed inside another site.
                Select “Open Live Website” to view and use the complete project in a new tab.
              </p>
            </div>
            {previewImage && (
              <img src={previewImage} alt={`${projectName} project preview`} className="project-preview-img" loading="lazy" />
            )}
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <ExternalLink size={16} aria-hidden="true" />
              <span>Open Live Website</span>
            </a>
          </div>
        ) : (
          <div className="live-preview-image-stage">
            {previewImage && (
              <img src={previewImage} alt={`${projectName} academic project preview`} className="project-preview-img" loading="lazy" />
            )}
            <p className="academic-preview-banner">Academic project preview · {statusLabel}</p>
          </div>
        )}

        <div className="preview-footnote">
          {liveUrl ? (
            <>
              <span>
                Live deployed web application preview &mdash; click{' '}
                <strong>Open Live Website</strong> to interact with the hosted site directly.
              </span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="preview-footnote-link"
              >
                <span>Open in New Tab</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </>
          ) : (
            <span>
              Academic software project · {technologies.join(' · ')}.
            </span>
          )}
        </div>
      </div>
    </>
  );
}
