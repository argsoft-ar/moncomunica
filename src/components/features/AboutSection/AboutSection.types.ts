import type { ReactNode } from 'react';

export interface AboutSectionProps {
  /** Eyebrow text above section heading */
  eyebrow?: string;
  /** Section heading title (e.g. "SOMOS MON") */
  title?: ReactNode;
  /** Section subtitle (e.g. "Ideas, estrategia y diseño.") */
  subtitle?: string;
  /** Array of paragraphs from the client specification */
  paragraphs?: string[];
  /** Legacy single description fallback */
  description?: string;
  /** Team image URL */
  imageUrl?: string;
  /** Image alternative text */
  imageAlt?: string;
  /** Optional circular stamp image URL */
  stampImageUrl?: string;
  /** Optional custom CSS class */
  className?: string;
}
