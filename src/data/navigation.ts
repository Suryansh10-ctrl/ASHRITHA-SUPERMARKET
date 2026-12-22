export interface NavItem {
  label: string;
  href: string;
}

export const primaryNavItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/departments/" },
  { label: "Experience", href: "/experience/" },
  { label: "Stores", href: "/stores/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNavItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/departments/" },
  { label: "Experience", href: "/experience/" },
  { label: "Stores", href: "/stores/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
];
