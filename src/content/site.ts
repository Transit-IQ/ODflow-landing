import type { NavLink } from '../types/content';

export const site = {
  name: 'ODflow',
  url: 'https://odflow.net',
  email: 'hello@odflow.net',
  title: "ODflow — Find the transit gaps cities can't see",
  description:
    'ODflow joins bus speed data, GTFS timetables, station boarding surveys and municipal service maps into one planning dashboard, so municipalities and transit authorities can see where the bus network underperforms — neighbourhood by neighbourhood.',
} as const;

export const navLinks: NavLink[] = [
  { label: 'Live dashboard', href: 'https://transit-iq.github.io/ODflow/', external: true },
];

export const headerCta: NavLink = { label: 'Request access', href: '#early-access' };

export const socialLinks = [
  { id: 'linkedin', label: 'ODflow on LinkedIn', href: '#' },
  { id: 'x', label: 'ODflow on X', href: '#' },
] as const;

export const copyright = `© ${new Date().getFullYear()} ODflow. All rights reserved.`;
