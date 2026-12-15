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

export interface EarlyAccessValues {
  name: string;
  organization: string;
  email: string;
  role: string;
}

/** What actually goes over the wire: the form values plus the anti-spam honeypot. */
export interface EarlyAccessSubmission extends EarlyAccessValues {
  /** Hidden field real visitors never fill in. Must be empty. */
  website: string;
}

/** A block of legal copy. Text may contain `[label](href)` links. */
export type LegalBlock = { type: 'p'; text: string } | { type: 'ul'; items: string[] };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  /** Human-readable, e.g. "15 December 2026". */
  updated: string;
  intro: string;
  sections: LegalSection[];
}
