import type { NavLink } from '../types/content';

export const site = {
  name: 'ODflow',
  url: 'https://odflow.net',
  email: 'hello@odflow.net',
  title: "ODflow — Find the transit gaps cities can't see",
  description:
    'ODflow shows cities, transport authorities and bus operators where bus lines should go — turning real passenger demand into line changes ready for approval.',
} as const;

export const navLinks: NavLink[] = [
  { label: 'Live demo', href: '/demo.html' },
];

// Absolute (`/#…`) so the CTA also works from the privacy and terms pages.
export const headerCta: NavLink = { label: 'Request access', href: '/#early-access' };

/** Static pages, one HTML entry each (see vite.config.ts). */
export const legalPaths = { privacy: '/privacy.html', terms: '/terms.html' } as const;

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: legalPaths.privacy },
  { label: 'Terms of Use', href: legalPaths.terms },
];

export const socialLinks = [
  { id: 'linkedin', label: 'ODflow on LinkedIn', href: '#' },
  { id: 'x', label: 'ODflow on X', href: '#' },
] as const;

export const copyright = `© ${new Date().getFullYear()} ODflow. All rights reserved.`;
