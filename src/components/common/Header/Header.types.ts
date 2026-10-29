export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderProps {
  /** Logo image source path */
  logoSrc?: string;
  /** Logo alternative text */
  logoAlt?: string;
  /** Navigation links array */
  navItems?: NavItem[];
  /** Optional custom CSS class */
  className?: string;
}
