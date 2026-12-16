import React, { useState, useRef, useEffect } from 'react';
import './Header.css';
import type { HeaderProps, NavItem } from './Header.types';

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'inicio', href: '#inicio' },
  { label: 'proyectos', href: '#proyectos' },
  { label: 'servicios', href: '#servicios' },
  { label: 'somos mon', href: '#somos-mon' },
  { label: 'contacto', href: '#contacto' },
];

export const Header: React.FC<HeaderProps> = ({
  logoSrc = '/images/logo3-marron.svg',
  logoAlt = 'MON Comunicación',
  navItems = DEFAULT_NAV_ITEMS,
  className = '',
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <header ref={headerRef} className={`header ${className}`.trim()}>
      <div className="header__container">
        {/* Logo */}
        <a href="#inicio" className="header__logo-link" aria-label="Ir al inicio">
          <img
            src={logoSrc}
            alt={logoAlt}
            className="header__logo"
          />
        </a>

        {/* Navigation */}
        <nav
          id="primary-navigation"
          className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`.trim()}
          aria-label="Navegación principal"
        >
          <ul className="header__nav-list">
            {navItems.map((item, index) => {
              const isLast = index === navItems.length - 1;
              return (
                <li key={item.href} className="header__nav-item">
                  <a
                    href={item.href}
                    className={`header__link ${isLast ? 'header__link--cta' : ''}`.trim()}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions (Mobile Menu Toggle) */}
        <div className="header__actions">
          <button
            type="button"
            className={`header__mobile-toggle ${isMobileMenuOpen ? 'header__mobile-toggle--open' : ''}`.trim()}
            onClick={toggleMobileMenu}
            aria-label="Alternar menú móvil"
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation"
          >
            <span className="header__mobile-icon"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
