import { FileCheck2, Gauge, Megaphone, Route, ShieldCheck, Users } from 'lucide-react';
import type { Callout, TrustItem } from '../types/content';

/**
 * The pilot city is Rahat. This page deliberately quotes no city-specific
 * figures yet: the previous Tel Aviv-Yafo numbers (segments, neighbourhoods, stops,
 * boardings, per-neighbourhood speeds) are in git history and must not be reused
 * for Rahat. Add Rahat's own figures here once they come from its pilot data.
 *
 * Copy policy: describe what planners get, never how it is built. Do not name
 * data sources, datasets, formats, coordinate systems, thresholds, counts of
 * inputs or architecture here (or in site.ts / index.html meta). The interactive
 * demo is separate and is not covered by this rule.
 */

export const hero = {
  badge: 'Live pilot · Rahat',
  headline: "Find the transit gaps cities can't see",
  description:
    'ODflow shows cities where their buses should go — turning real passenger demand into bus-line changes the transport authority can approve.',
  cta: { label: 'Request early access', href: '#early-access' },
} as const;

export const problem = {
  eyebrow: 'The Problem',
  headline: 'Planners see where riders get on. Never where they get off.',
  body: 'Today\'s passenger counts show where people board a bus, not where they are going. People who drive do not appear at all. So bus lines change by complaint rather than by evidence, and "who is underserved?" rarely gets a real answer.',
} as const;

export const problemCallouts: Callout[] = [
  {
    id: 'half-the-trip',
    icon: Route,
    stat: 'Half the trip is missing',
    label:
      'Counts record the start of a journey, never its end — so no one knows where residents actually need to go',
  },
  {
    id: 'invisible-drivers',
    icon: Users,
    stat: 'Drivers are invisible',
    label:
      'People who drive today are absent from the data, so the demand a better bus could win is unknown',
  },
  {
    id: 'by-complaint',
    icon: Megaphone,
    stat: 'Lines change by complaint',
    label:
      'Without evidence, route changes follow whoever asks loudest, and local authorities struggle to judge the plans put in front of them',
  },
];

export const solution = {
  eyebrow: 'The Solution',
  headline: 'Bus lines built around where people actually travel.',
  body: 'ODflow maps where residents need to go and proposes improvements to existing lines — routes, stops and frequencies — with the fewest transfers and a travel time that competes with the car. Every proposal is measured in the transport authority\'s own service indicators, so it arrives ready for approval.',
  cta: { label: 'Request a pilot demo', href: '#early-access' },
} as const;

export const mockup = {
  title: 'Bus-line proposal',
  subtitle: 'Rahat',
  mapBadge: 'Proposed change',
  highlightsLabel: 'In every proposal',
  highlights: [
    'Where residents need to travel',
    'Routes, stops and frequencies',
    'Fewest transfers, competitive with the car',
    'Scored on the authority\'s service indicators',
  ],
} as const;

export const earlyAccess = {
  headline: 'Request early access',
  subtext:
    'ODflow is running its first pilot in Rahat. If you work in a city, a transport authority or a bus operator and want the same view of your own network, tell us where to start.',
  submitLabel: 'Request access',
  submittingLabel: 'Sending…',
  successMessage: "Thanks — we've received your request and will be in touch shortly.",
  invalidMessage: 'Please check your details and try again.',
  failureMessage: "Something went wrong and your request wasn't sent. Please try again, or email us at",
  privacyNote: { text: "We'll use these details to respond to your request. Read our", linkLabel: 'Privacy Policy' },
} as const;

export const trust = {
  headline: 'Designed for cities, transport authorities and operators',
} as const;

export const trustItems: TrustItem[] = [
  {
    id: 'service-indicators',
    icon: FileCheck2,
    label: "Every proposal is measured in the transport authority's own service indicators",
  },
  {
    id: 'privacy',
    icon: ShieldCheck,
    label: 'No personal data in the product. Every figure is an aggregate',
  },
  {
    id: 'no-infrastructure',
    icon: Gauge,
    label: 'No new infrastructure or hardware required',
  },
];
