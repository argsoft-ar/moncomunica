import React from 'react';
import './HeroSection.css';
import type { HeroSectionProps } from './HeroSection.types';

export const HeroSection: React.FC<HeroSectionProps> = ({
  title = (
    <>
      Creamos marcas <br />
      que <span className="hero__highlight">conectan</span>
    </>
  ),
  description = 'Somos un estudio de comunicación y diseño que combina estrategia, creatividad e identidad visual para construir marcas con personalidad y valor.',
  primaryCtaText = 'Conocé nuestros proyectos',
  primaryCtaHref = '#proyectos',
  secondaryCtaText = 'Hablemos de tu marca',
  secondaryCtaHref = '#contacto',
  imageSrc = 'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341042/MON_COMUNICACION_30_ctgp77.jpg',
  badgeImageSrc = '/images/logo-sn-marron.png',
  className = '',
}) => {
  return (
    <section className={`hero ${className}`.trim()} id="inicio">
      <div className="hero__container">
        
        {/* Left Column: Editorial Text & CTAs */}
        <div className="hero__content">
          <h1 className="hero__title">{title}</h1>
          <p className="hero__description">{description}</p>
          
          <div className="hero__actions">
            <a href={primaryCtaHref} className="hero__btn hero__btn--primary">
              <span>{primaryCtaText}</span>
            </a>
            <a href={secondaryCtaHref} className="hero__btn hero__btn--secondary">
              <span>{secondaryCtaText}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Architectural Framed Visual with Stamp */}
        {imageSrc && (
          <div className="hero__visual">
            <div className="hero__image-frame">
              <img
                src={imageSrc}
                alt="Estudio MON Comunicación"
                className="hero__image"
                loading="eager"
              />
              {badgeImageSrc && (
                <div className="hero__stamp-wrap" aria-hidden="true">
                  <img
                    src={badgeImageSrc}
                    alt=""
                    className="hero__stamp-img"
                  />
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
