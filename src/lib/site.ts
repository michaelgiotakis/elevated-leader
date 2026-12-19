export const SITE_NAME = "The Elevated Leader";
export const SITE_TAGLINE = "Lead a business that carries more without you.";
export const SITE_DESCRIPTION =
  "For female founders of established businesses. Build a business that can carry more, so you have greater choice over what you carry.";
export const SITE_URL = "https://www.theelevatedleader.com.au";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/ecosystem" },
  { label: "Our Experience", href: "/our-experience" },
  { label: "Working With TEL", href: "/working-with-tel" },
];

export const FOOTER_LINKS: NavItem[] = [
  ...NAV_LINKS.slice(1),
  { label: "Privacy Policy", href: "/privacy" },
];

export const DIAGNOSTIC_HOST = "diagnostic.theelevatedleader.com.au";
export const DIAGNOSTIC_URL = `https://${DIAGNOSTIC_HOST}`;

export const CTA_LINKS = {
  diagnostic: DIAGNOSTIC_URL,
} as const;
