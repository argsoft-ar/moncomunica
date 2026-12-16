export interface ServiceCategoryGroup {
  category: string;
  items: string[];
}

export interface Service {
  id: string;
  serviceKey?: string;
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
  /** Callback when a service CTA is clicked to preselect it in ContactSection */
  onSelectService?: (serviceKey: string) => void;
  /** Optional custom CSS class */
  className?: string;
}
