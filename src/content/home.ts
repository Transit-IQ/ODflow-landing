import { Clock, Database, FileCheck2, Gauge, Layers, ShieldCheck } from 'lucide-react';
import type { Callout, NeighbourhoodSample, TrustItem } from '../types/content';

/**
 * Every figure on this page comes from the live Tel Aviv-Yafo pilot dashboard,
 * not from an illustration. If a number here changes, it changed in the data —
 * see the dashboard repo's data/README.md for each source.
 */

export const hero = {
  badge: 'Live pilot · Tel Aviv-Yafo',
  headline: "Find the transit gaps cities can't see",
  description:
    'ODflow joins segment-level bus speeds, the national timetable, station boarding surveys and municipal service maps into a single view — so planners can see, neighbourhood by neighbourhood, where the bus network underperforms and who that leaves behind.',
  cta: { label: 'Request early access', href: '#early-access' },
} as const;

export const problem = {
  eyebrow: 'The Problem',
  headline: 'The data already exists. It just never comes together.',
  body: 'A city usually holds everything needed to find its transit gaps: how fast buses actually move on each road segment, the published timetable, station-level boarding surveys, maps of schools and clinics, census population. They are published by different bodies, in different formats, in different coordinate systems, and they are almost never joined. So "which neighbourhood is underserved?" turns into a months-long GIS project — and mostly does not get asked.',
} as const;

export const problemCallouts: Callout[] = [
  {
    id: 'siloed-sources',
    icon: Database,
    stat: 'Five sources',
    label:
      'Bus speeds, GTFS timetables, station surveys, municipal facility maps and census population — each published separately, none designed to be read together',
  },
  {
    id: 'projections',
    icon: Layers,
    stat: 'Two coordinate systems',
    label:
      'Municipal GIS ships on a national grid, transit data on world coordinates. Getting both onto one map is where most analyses quietly stall',
  },
  {
    id: 'granularity',
    icon: Clock,
    stat: '35 readings per segment',
    label:
      'Bus speed varies by weekday and by hour. A single daily average hides exactly the peak-hour failures worth fixing',
  },
];

export const solution = {
  eyebrow: 'The Solution',
  headline: 'One map. Every layer that matters.',
  body: 'ODflow runs that join once, offline, and ships a dashboard a planner can simply open: bus speeds by weekday and time window, congestion hotspots under 15 km/h, every surveyed stop with its real daily boardings, and the schools, clinics and community facilities residents are trying to reach. Select a neighbourhood and every figure rescopes to its official municipal boundary.',
  cta: { label: 'Request a pilot demo', href: '#early-access' },
} as const;

export const mockup = {
  title: 'Bus speed network',
  subtitle: 'Tel Aviv-Yafo · 15,349 road segments',
  mapBadge: 'Weekday average',
  zonesLabel: 'Neighbourhoods — slowest bus speeds first',
} as const;

/**
 * Real output from the pilot: weekday-average bus speed, and the share of each
 * neighbourhood's segments below the 15 km/h congestion threshold.
 */
export const neighbourhoodSamples: NeighbourhoodSample[] = [
  { id: 'kerem', name: 'Kerem HaTeimanim', speedKmh: 17.9, congestedPct: 31, severity: 'high' },
  { id: 'hatikva', name: 'HaTikva', speedKmh: 21.6, congestedPct: 23, severity: 'medium' },
  { id: 'shapira', name: 'Shapira', speedKmh: 29.2, congestedPct: 7, severity: 'low' },
];

export const earlyAccess = {
  headline: 'Request early access',
  subtext:
    'ODflow is running its first pilot on Tel Aviv-Yafo — 71 neighbourhoods, 957 surveyed stops, 422,000 boardings a day. If you work in a municipal transportation department or a transit authority and want the same view of your city, tell us where to start.',
  submitLabel: 'Request access',
  successMessage: "Thanks — we've received your request and will be in touch shortly.",
} as const;

export const trust = {
  headline: 'Designed for municipal and transit agency use',
} as const;

export const trustItems: TrustItem[] = [
  {
    id: 'official-sources',
    icon: FileCheck2,
    label: 'Built only on official published sources — national GTFS, municipal open data, national statistics',
  },
  {
    id: 'privacy',
    icon: ShieldCheck,
    label: 'No personal data anywhere. Every figure is an aggregate at segment, stop or neighbourhood level',
  },
  {
    id: 'static',
    icon: Gauge,
    label: 'Ships as a static site — no runtime backend to procure, host or secure',
  },
];
