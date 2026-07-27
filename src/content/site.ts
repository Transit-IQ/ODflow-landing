import type { NavLink } from '../types/content';

export const site = {
  name: 'ODflow',
  url: 'https://odflow.net',
  email: 'hello@odflow.net',
  title: "ODflow — Find the transit gaps cities can't see",
  description:
    'ODflow identifies underserved public transit areas and turns coverage gap data into actionable dashboards for municipalities and transit authorities.',
} as const;

export const navLinks: NavLink[] = [{ label: 'Dashboard', href: '/dashboard-preview' }];

export const headerCta: NavLink = { label: 'Request access', href: '#early-access' };

export const socialLinks = [
  { id: 'linkedin', label: 'ODflow on LinkedIn', href: '#' },
  { id: 'x', label: 'ODflow on X', href: '#' },
] as const;

export const copyright = `© ${new Date().getFullYear()} ODflow. All rights reserved.`;
