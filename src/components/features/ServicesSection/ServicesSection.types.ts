export interface ServiceCategoryGroup {
  category: string;
  items: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  featuresTitle?: string;
  features?: string[];
  groups?: ServiceCategoryGroup[];
  ctaText?: string;
  ctaHref?: string;
}

export interface ServicesSectionProps {
  /** Eyebrow text above section heading */
  eyebrow?: string;
  /** Section heading */
  title?: string;
  /** Array of services */
  services?: Service[];
  /** Optional custom CSS class */
  className?: string;
}
