import React, { useState, useRef, useEffect } from 'react';
import './ServicesSection.css';
import type { ServicesSectionProps, Service } from './ServicesSection.types';

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  eyebrow = 'PROPUESTA DE VALOR',
  title = 'Nuestros Servicios',
  services = [],
  onSelectService,
  className = '',
}) => {
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  const trayRef = useRef<HTMLDivElement>(null);

  const toggleDetail = (id: string) => {
    setActiveDetailId((prev) => (prev === id ? null : id));
  };

  const closeDetail = () => {
    setActiveDetailId(null);
  };

  useEffect(() => {
    if (activeDetailId && trayRef.current) {
      const timer = setTimeout(() => {
        trayRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);

      return () => clearTimeout(timer);
    }
  }, [activeDetailId]);

  if (services.length === 0) return null;

  const activeService: Service | undefined = services.find((s) => s.id === activeDetailId);

  return (
    <section className={`services ${className}`.trim()} id="servicios">
      <div className="services__container">
        
        {/* Section General Header */}
        <header className="services__header">
          {eyebrow && <span className="services__eyebrow">{eyebrow}</span>}
          <h2 className="services__title">{title}</h2>
        </header>

        {/* 3 Balanced Equal-Height Cards */}
        <div className="services__cards-grid">
          {services.map((service, index) => {
            const formattedNumber = String(index + 1).padStart(2, '0');
            const isOpen = activeDetailId === service.id;

            return (
              <article
                key={service.id}
                className={`services__card ${isOpen ? 'services__card--active' : ''}`}
              >
                <div className="services__card-head">
                  <span className="services__card-number">{formattedNumber}</span>
                </div>

                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>

                <div className="services__card-actions">
                  <button
                    type="button"
                    className={`services__toggle-btn ${isOpen ? 'services__toggle-btn--open' : ''}`}
                    onClick={() => toggleDetail(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? 'services-tray' : undefined}
                  >
                    <span>{isOpen ? 'Ocultar qué incluye' : 'Ver qué incluye'}</span>
                    <span className="services__toggle-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-Width Tray for Active Service Detail */}
        {activeService && (
          <div
            id="services-tray"
            ref={trayRef}
            className="services__tray"
            role="region"
            aria-label={`Detalle de ${activeService.title}`}
          >
            {/* Tray Header */}
            <div className="services__tray-header">
              <div className="services__tray-title-wrap">
                <h4 className="services__tray-title">{activeService.title}</h4>
              </div>

              <button
                type="button"
                className="services__tray-close"
                onClick={closeDetail}
                aria-label="Cerrar detalle"
              >
                <span>Cerrar</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="services__tray-divider" aria-hidden="true" />

            {/* Tray Body Content */}
            <div className="services__tray-body">
              {/* Case 1: Editorial Timeline for 4-Step Methodology */}
              {activeService.groups && activeService.groups.length > 0 ? (
                <div className="services__timeline-wrap">
                  <div className="services__tray-section-header">
                    <span className="services__tray-section-label">
                      {activeService.featuresTitle || 'Metodología de 4 Etapas:'}
                    </span>
                    <span className="services__timeline-caption">
                      Ciclo estratégico mensual
                    </span>
                  </div>

                  <div className="services__timeline">
                    {activeService.groups.map((group, gIdx) => {
                      const stepNum = String(gIdx + 1).padStart(2, '0');
                      return (
                        <div key={gIdx} className="services__timeline-step">
                          <div className="services__timeline-node">
                            <span className="services__timeline-number">{stepNum}</span>
                          </div>

                          <div className="services__timeline-content">
                            <h5 className="services__timeline-step-title">{group.category}</h5>
                            <ul className="services__timeline-list">
                              {group.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="services__timeline-item">
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Case 2: Flat List of Deliverables (Branding / Foto & Video) */
                activeService.features && activeService.features.length > 0 && (
                  <div className="services__tray-deliverables">
                    <span className="services__tray-section-label">
                      {activeService.featuresTitle || 'Lo que hacemos:'}
                    </span>

                    <ul className={`services__deliverables-grid ${activeService.features.length <= 4 ? 'services__deliverables-grid--4cols' : 'services__deliverables-grid--6cols'}`}>
                      {activeService.features.map((feature, fIdx) => (
                        <li key={fIdx} className="services__deliverable-item">
                          <span className="services__deliverable-bullet" aria-hidden="true">✦</span>
                          <span className="services__deliverable-text">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>

            {/* Tray Footer with Direct Action */}
            {activeService.ctaText && (
              <div className="services__tray-footer">
                <a
                  href={activeService.ctaHref || '#contacto'}
                  className="services__tray-cta"
                  onClick={() => {
                    if (activeService.serviceKey && onSelectService) {
                      onSelectService(activeService.serviceKey);
                    }
                  }}
                >
                  <span>{activeService.ctaText}</span>
                </a>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
