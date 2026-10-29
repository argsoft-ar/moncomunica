import React, { useState } from 'react';
import './ContactSection.css';
import type { ContactSectionProps, ContactServiceOption, ContactDirectInfo } from './ContactSection.types';

const DEFAULT_SERVICE_OPTIONS: ContactServiceOption[] = [
  { value: 'identidad', label: 'Quiero trabajar mi identidad' },
  { value: 'contenido', label: 'Quiero crear contenido' },
  { value: 'redes', label: 'Quiero gestionar mis redes' },
];

const DEFAULT_DIRECT_INFO: ContactDirectInfo = {
  email: 'moncomunica@gmail.com',
  whatsappDisplay: '+54 9 11 6736 8908',
  whatsappPhone: '5491167368908',
  instagramHandle: '@moncomunica',
  instagramUrl: 'https://www.instagram.com/moncomunica/',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  eyebrow = 'INICIEMOS LA CONVERSACIÓN',
  title = 'Hablemos de tu marca',
  description = 'Contanos qué estás buscando y qué te gustaría desarrollar. Queremos conocer tu proyecto y saber cómo podemos acompañarte.',
  directInfo = DEFAULT_DIRECT_INFO,
  serviceOptions = DEFAULT_SERVICE_OPTIONS,
  submitButtonText = 'Enviar consulta',
  recipientEmail = 'moncomunica@gmail.com',
  className = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    service: '',
    project: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');

    // Simulate async delivery & mailto fallback
    setTimeout(() => {
      setFormStatus('success');
      const subject = encodeURIComponent(`Consulta MON Comunicación - ${formData.brand || formData.name}`);
      const body = encodeURIComponent(
        `Nombre: ${formData.name}\nEmail: ${formData.email}\nMarca: ${formData.brand}\nServicio de interés: ${formData.service}\n\nProyecto:\n${formData.project}`
      );
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

      setTimeout(() => {
        setFormStatus('idle');
        setFormData({
          name: '',
          email: '',
          brand: '',
          service: '',
          project: '',
        });
      }, 4000);
    }, 800);
  };

  return (
    <section className={`contact ${className}`.trim()} id="contacto">
      <div className="contact__container">
        
        {/* Left Column: Context & Direct Contact Links */}
        <div className="contact__info">
          {eyebrow && <span className="contact__eyebrow">{eyebrow}</span>}
          <h2 className="contact__title">{title}</h2>
          <p className="contact__description">{description}</p>

          <div className="contact__direct-channels">
            <span className="contact__channels-title">Canales directos:</span>
            
            {directInfo.email && (
              <a href={`mailto:${directInfo.email}`} className="contact__channel-link">
                <span>{directInfo.email}</span>
              </a>
            )}

            {directInfo.whatsappDisplay && (
              <a
                href={`https://wa.me/${directInfo.whatsappPhone || '5491167368908'}?text=${encodeURIComponent('¡Hola MON Comunicación! Me gustaría consultar sobre sus servicios.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-link"
              >
                <span>{directInfo.whatsappDisplay}</span>
              </a>
            )}

            {directInfo.instagramHandle && (
              <a
                href={directInfo.instagramUrl || 'https://www.instagram.com/moncomunica/'}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-link"
              >
                <span>{directInfo.instagramHandle}</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Column: 5-Field Architectural Form */}
        <div className="contact__form-card">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__grid">
              
              {/* Field 1: Nombre y apellido */}
              <div className="contact__field">
                <label htmlFor="name" className="contact__label">
                  Nombre y apellido *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="contact__input"
                  placeholder="Tu nombre completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Field 2: Email */}
              <div className="contact__field">
                <label htmlFor="email" className="contact__label">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="contact__input"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Field 3: Marca o emprendimiento */}
              <div className="contact__field">
                <label htmlFor="brand" className="contact__label">
                  Marca o emprendimiento *
                </label>
                <input
                  type="text"
                  id="brand"
                  name="brand"
                  className="contact__input"
                  placeholder="Nombre de tu marca"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Field 4: ¿Qué servicio te interesa? */}
              <div className="contact__field">
                <label htmlFor="service" className="contact__label">
                  ¿Qué servicio te interesa? *
                </label>
                <div className="contact__select-wrap">
                  <select
                    id="service"
                    name="service"
                    className="contact__input contact__select"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Selecciona una opción...</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="contact__select-arrow" aria-hidden="true">▾</span>
                </div>
              </div>

              {/* Field 5: Contanos sobre tu proyecto */}
              <div className="contact__field contact__field--full">
                <label htmlFor="project" className="contact__label">
                  Contanos sobre tu proyecto *
                </label>
                <textarea
                  id="project"
                  name="project"
                  className="contact__input contact__textarea"
                  placeholder="¿En qué etapa estás y qué te gustaría lograr juntos?"
                  rows={4}
                  value={formData.project}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* Submit Action */}
            <div className="contact__submit-wrap">
              <button
                type="submit"
                className={`contact__submit-btn ${formStatus === 'success' ? 'contact__submit-btn--success' : ''}`}
                disabled={formStatus === 'loading' || formStatus === 'success'}
              >
                <span>
                  {formStatus === 'loading'
                    ? 'Enviando...'
                    : formStatus === 'success'
                    ? '¡Consulta enviada con éxito!'
                    : submitButtonText}
                </span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};
