export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterProps {
  brandName?: string;
  brandTagline?: string;
  logoSrc?: string;
  contactEmail?: string;
  contactWhatsApp?: {
    display: string;
    phone: string;
  };
  socialLinks?: FooterLink[];
  navLinks?: FooterLink[];
  copyrightYear?: number;
  copyrightText?: string;
  developerText?: string;
  developerUrl?: string;
  className?: string;
}
