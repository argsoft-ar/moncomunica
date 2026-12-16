export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface PortfolioSectionProps {
  /** Optional eyebrow text */
  eyebrow?: string;
  /** Section heading title (defaults to "Proyectos") */
  title?: string;
  /** Array of projects to display */
  projects: Project[];
  /** Behance portfolio URL for the 6th CTA card */
  behanceUrl?: string;
  /** Optional custom CSS class */
  className?: string;
}
