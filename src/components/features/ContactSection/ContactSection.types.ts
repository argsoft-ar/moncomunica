export interface ContactServiceOption {
  value: string;
  label: string;
}

export interface ContactDirectInfo {
  email?: string;
  whatsappDisplay?: string;
  whatsappPhone?: string;
  instagramHandle?: string;
  instagramUrl?: string;
}

export interface ContactSectionProps {
  /** Eyebrow text above title */
  eyebrow?: string;
  /** Section title */
  title?: string;
  /** Section intro description */
  description?: string;
  /** Direct contact info (email, whatsapp, ig) */
  directInfo?: ContactDirectInfo;
  /** Dropdown service options */
  serviceOptions?: ContactServiceOption[];
  /** Submit button text */
  submitButtonText?: string;
  /** Recipient email for mailto fallback */
  recipientEmail?: string;
  /** Preselected service option value */
  selectedService?: string;
  /** Optional custom CSS class */
  className?: string;
}
