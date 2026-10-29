import React from 'react';
import './PortfolioSection.css';
import type { PortfolioSectionProps } from './PortfolioSection.types';

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  eyebrow = 'TRABAJOS SELECCIONADOS',
  title = 'Proyectos',
  projects = [],
  className = '',
}) => {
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
                <div className="portfolio__card">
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
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
