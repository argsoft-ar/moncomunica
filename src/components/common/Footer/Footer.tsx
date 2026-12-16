import React from 'react';
import './Footer.css';
import type { FooterProps, FooterLink } from './Footer.types';

const DEFAULT_NAV_LINKS: FooterLink[] = [
  { label: 'Inicio', url: '#inicio' },
  { label: 'Proyectos', url: '#proyectos' },
  { label: 'Servicios', url: '#servicios' },
  { label: 'somos mon', url: '#somos-mon' },
  { label: 'Contacto', url: '#contacto' },
];

const DEFAULT_SOCIAL_LINKS: FooterLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/moncomunica/' },
  { label: 'Behance', url: 'https://www.behance.net/evaami206d1' },
];

export const Footer: React.FC<FooterProps> = ({
  brandName = 'moncomunica | Estudio',
  brandTagline = 'Ideas, estrategia y diseño.',
  logoSrc = '/images/logo3-marron.svg',
  contactEmail = 'moncomunica@gmail.com',
  contactWhatsApp = {
    display: '+54 9 11 6736 8908',
    phone: '5491167368908',
  },
  navLinks = DEFAULT_NAV_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  copyrightYear = 2026,
  copyrightText = 'MON Comunicación. Todos los derechos reservados.',
  developerText = 'Argsoft.ar',
  developerUrl = 'https://www.argsoft.ar/',
  className = '',
}) => {
  return (
    <footer className={`footer ${className}`.trim()}>
      <div className="footer__container">
        
        {/* 4-Column Minimalist Grid */}
        <div className="footer__grid">
          
          {/* Column 1: Identidad */}
          <div className="footer__col footer__col--brand">
            <a href="#inicio" className="footer__logo-link" aria-label="Ir al inicio">
              <img
                src={logoSrc}
                alt="MON Comunicación"
                className="footer__logo"
                loading="lazy"
              />
            </a>
            <p className="footer__brand-title">{brandName}</p>
            <p className="footer__brand-tagline">{brandTagline}</p>
          </div>

          {/* Column 2: Navegación */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navegación</h4>
            <ul className="footer__list">
              {navLinks.map((item) => (
                <li key={item.url} className="footer__list-item">
                  <a href={item.url} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contacto */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contacto</h4>
            <ul className="footer__list">
              <li className="footer__list-item">
                <a href={`mailto:${contactEmail}`} className="footer__link">
                  {contactEmail}
                </a>
              </li>
              <li className="footer__list-item">
                <a
                  href={`https://wa.me/${contactWhatsApp.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  {contactWhatsApp.display}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Redes sociales */}
          <div className="footer__col">
            <h4 className="footer__col-title">Redes sociales</h4>
            <ul className="footer__list">
              {socialLinks.map((social) => (
                <li key={social.url} className="footer__list-item">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__link"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {copyrightYear} {copyrightText}
          </p>
          <p className="footer__developer">
            Desarrollado por{' '}
            <a
              href={developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__dev-link"
            >
              {developerText}
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};
