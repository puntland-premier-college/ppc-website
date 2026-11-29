export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface ExternalNavItem {
  label: string;
  href: string;
  external: boolean;
}
