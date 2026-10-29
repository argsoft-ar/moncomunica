import React from 'react';
import './AboutSection.css';
import type { AboutSectionProps } from './AboutSection.types';

export const AboutSection: React.FC<AboutSectionProps> = ({
  eyebrow = 'FILOSOFÍA DE TRABAJO',
  title = 'SOMOS MON',
  subtitle = 'Ideas, estrategia y diseño.',
  paragraphs = [
    'Un estudio de comunicación y diseño formado por mujeres.',
    'Compartimos ideas, nos complementamos y trabajamos en equipo, aportando experiencia y creatividad a cada proyecto.',
    'Acompañamos a nuestros clientes en cada etapa, trabajando a la par para construir una marca que refleje su identidad y conecte con su público.',
  ],
  description,
  imageUrl = 'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341043/MON_COMUNICACION_24_j1tkos.jpg',
  imageAlt = 'Estudio MON Comunicación',
  stampImageUrl = '/images/logo-sn-marron.png',
  className = '',
}) => {
  const contentParagraphs = paragraphs && paragraphs.length > 0
    ? paragraphs
    : description ? [description] : [];

  return (
    <section className={`about ${className}`.trim()} id="somos-mon">
      <div className="about__container">
        
        {/* Left Column: Text Content */}
        <div className="about__content">
          {eyebrow && <span className="about__eyebrow">{eyebrow}</span>}
          <h2 className="about__title">{title}</h2>
          {subtitle && <h3 className="about__subtitle">{subtitle}</h3>}

          <div className="about__paragraphs">
            {contentParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={`about__paragraph ${idx === 0 ? 'about__paragraph--lead' : ''}`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Frame with Stamp */}
        <div className="about__visual">
          <div className="about__image-wrapper">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="about__image"
              loading="lazy"
            />
            {stampImageUrl && (
              <div className="about__stamp" aria-hidden="true">
                <img
                  src={stampImageUrl}
                  alt=""
                  className="about__stamp-img"
                />
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
