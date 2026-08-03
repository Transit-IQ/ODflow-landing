import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
  /** Points off-site (the live dashboard), so it opens in a new tab. */
  external?: boolean;
}

export interface Callout {
  id: string;
  icon: LucideIcon;
  stat: string;
  label: string;
}

export interface TrustItem {
  id: string;
  icon: LucideIcon;
  label: string;
}

export type GapSeverity = 'high' | 'medium' | 'low';

/**
 * One row of the dashboard preview. These are the two figures the product
 * actually reports per neighbourhood — average bus speed, and the share of road
 * segments running below the 15 km/h congestion threshold.
 */
export interface NeighbourhoodSample {
  id: string;
  name: string;
  /** Average bus speed, km/h, weekday average across all time windows. */
  speedKmh: number;
  /** Share of the neighbourhood's segments under 15 km/h. */
  congestedPct: number;
  severity: GapSeverity;
}

export interface EarlyAccessValues {
  name: string;
  organization: string;
  email: string;
  role: string;
}
