import { AlertCircle, BarChart3, Building2, Clock, Map, ShieldCheck } from 'lucide-react';
import type { Callout, CoverageZone, TrustItem } from '../types/content';

export const hero = {
  badge: 'Coming soon — pilot program open',
  headline: "Find the transit gaps cities can't see",
  description:
    'ODflow identifies underserved public transit areas and turns coverage gap data into actionable dashboards for municipalities and transit authorities.',
  cta: { label: 'Request early access', href: '#early-access' },
} as const;

export const problem = {
  eyebrow: 'The Problem',
  headline: 'Transit authorities are flying blind',
  body: 'Coverage planning still relies on outdated surveys, manual passenger counts, and institutional memory. By the time data is collected and analyzed, the gaps have grown — and underserved neighborhoods stay underserved.',
} as const;

export const problemCallouts: Callout[] = [
  {
    id: 'lag',
    icon: Clock,
    stat: '18–24 months',
    label: 'Average lag between survey collection and route adjustment',
  },
  {
    id: 'manual-counts',
    icon: BarChart3,
    stat: 'Manual counts',
    label: 'Still the primary data source for most transit agencies',
  },
  {
    id: 'invisible-gaps',
    icon: AlertCircle,
    stat: 'Invisible gaps',
    label: 'Demand exists in underserved zones — but no tool surfaces it',
  },
];

export const solution = {
  eyebrow: 'The Solution',
  headline: 'Surface the gaps. Prioritize the investment.',
  body: 'ODflow ingests mobility data, models demand against existing coverage, and surfaces underserved zones in a clear planning dashboard. City planners get actionable insight — not another spreadsheet.',
  cta: { label: 'Request a pilot demo', href: '#early-access' },
} as const;

export const mockup = {
  title: 'Coverage Gap Analysis',
  subtitle: 'Metro Region · Q3 2026',
  mapBadge: 'Live coverage model',
  zonesLabel: 'Underserved zones — ranked by gap severity',
} as const;

export const coverageZones: CoverageZone[] = [
  { id: 'eastside', name: 'Eastside Corridor', demand: 84, coverage: 31, gap: 'high' },
  { id: 'north-industrial', name: 'North Industrial', demand: 61, coverage: 48, gap: 'medium' },
  { id: 'riverside', name: 'Riverside District', demand: 79, coverage: 22, gap: 'high' },
];

export const earlyAccess = {
  headline: 'Request early access',
  subtext:
    "ODflow is currently in pilot with select municipalities. If you represent a transit agency or city transportation department, we'd like to hear from you.",
  submitLabel: 'Request access',
  successMessage: "Thanks — we've received your request and will be in touch shortly.",
} as const;

export const trust = {
  headline: 'Designed for municipal and transit agency use',
} as const;

export const trustItems: TrustItem[] = [
  { id: 'procurement', icon: Building2, label: 'Built for government procurement workflows' },
  { id: 'privacy', icon: ShieldCheck, label: 'Data privacy and security by design' },
  { id: 'pilot-ready', icon: Map, label: 'Pilot-ready for transit agencies of any size' },
];
