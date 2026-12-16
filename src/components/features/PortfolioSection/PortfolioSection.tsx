import React, { useState, useEffect } from 'react';
import './PortfolioSection.css';
import type { PortfolioSectionProps, Project } from './PortfolioSection.types';

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  eyebrow = 'TRABAJOS SELECCIONADOS',
  title = 'Proyectos',
  projects = [],
  behanceUrl = 'https://www.behance.net/evaami206d1',
  className = '',
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className={`portfolio ${className}`.trim()} id="proyectos">
      <div className="portfolio__container">
        
        {/* Section Header */}
        <header className="portfolio__header">
          {eyebrow && <span className="portfolio__eyebrow">{eyebrow}</span>}
          <h2 className="portfolio__title">{title}</h2>
        </header>

        {/* Minimalist Uniform Editorial Grid */}
        <div className="portfolio__grid">
          {projects.map((project) => {
            return (
              <article key={project.id} className="portfolio__item">
                <button
                  type="button"
                  className="portfolio__card"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Ver proyecto ${project.title}`}
                >
                  <div className="portfolio__image-wrap">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="portfolio__image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="portfolio__info">
                    <h3 className="portfolio__item-title">{project.title}</h3>
                    <span className="portfolio__item-category">{project.category}</span>
                  </div>
                </button>
              </article>
            );
          })}

          {behanceUrl && (
            <article className="portfolio__item portfolio__item--cta">
              <a
                href={behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio__cta-card"
              >
                <span className="portfolio__cta-eyebrow">PORTFOLIO COMPLETO</span>
                <h3 className="portfolio__cta-title">¿Querés ver más trabajos?</h3>
                <p className="portfolio__cta-desc">
                  Explorá otros proyectos de identidad, dirección de arte y redes.
                </p>
                <span className="portfolio__cta-badge">Ver en Behance →</span>
              </a>
            </article>
          )}
        </div>

      </div>

      {/* Accessible Lightbox Modal */}
      {selectedProject && (
        <div
          className="portfolio__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="portfolio__lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="portfolio__lightbox-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar vista previa"
            >
              ✕
            </button>

            <div className="portfolio__lightbox-media">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                className="portfolio__lightbox-image"
              />
            </div>

            <div className="portfolio__lightbox-info">
              <span className="portfolio__item-category">{selectedProject.category}</span>
              <h3 className="portfolio__lightbox-title">{selectedProject.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
