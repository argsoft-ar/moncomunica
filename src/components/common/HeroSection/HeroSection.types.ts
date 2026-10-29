import type { ReactNode } from 'react';

export interface HeroSectionProps {
  /** The main title, supports ReactNode for italic accents */
  title?: ReactNode;
  /** Description paragraph below the title */
  description?: string;
  /** Primary button text (e.g. "Conocé nuestros proyectos") */
  primaryCtaText?: string;
  /** Primary button href target */
  primaryCtaHref?: string;
  /** Secondary button text (e.g. "Hablemos de tu marca") */
  secondaryCtaText?: string;
  /** Secondary button href target */
  secondaryCtaHref?: string;
  /** Image URL for the right column visual */
  imageSrc?: string;
  /** Optional circular stamp badge image URL */
  badgeImageSrc?: string;
  /** Optional custom CSS class */
  className?: string;
}
