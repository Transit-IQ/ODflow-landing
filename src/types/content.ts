import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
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

export interface CoverageZone {
  id: string;
  name: string;
  demand: number;
  coverage: number;
  gap: GapSeverity;
}

export interface EarlyAccessValues {
  name: string;
  organization: string;
  email: string;
  role: string;
}
