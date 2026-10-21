import {
  allDay,
  busLines,
  cityBoundary,
  DAILY_BOARDINGS,
  dayFactors,
  junctions,
  neighbourhoods,
  periods,
  roads,
  suggestions,
  yarkon,
  type Junction,
  type Neighbourhood,
  type Period,
  type Pt,
} from './data';

export type PeriodSel = number | 'all';
export type DaySel = number | 'avg';
export type Severity = 'severe' | 'moderate' | 'served';

export const nbById = new Map(neighbourhoods.map((n) => [n.id, n]));
export const junctionById = new Map(junctions.map((j) => [j.id, j]));

export function periodOf(sel: PeriodSel): Period {
  return sel === 'all' ? allDay : periods[sel];
}

export function dayFactor(sel: DaySel): number {
  return sel === 'avg' ? 1 : dayFactors[sel];
}

// ---------- גאומטריה ----------

export function pointInPolygon([x, y]: Pt, poly: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function distToSegment([px, py]: Pt, [ax, ay]: Pt, [bx, by]: Pt): number {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

export function distToPolyline(p: Pt, pts: Pt[]): number {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) best = Math.min(best, distToSegment(p, pts[i], pts[i + 1]));
  return best;
}

/** Catmull-Rom דרך הנקודות, כנתיב SVG. */
export function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function arcPath([ax, ay]: Pt, [bx, by]: Pt, bend = 0.22): string {
  const cx = (ax + bx) / 2 - (by - ay) * bend;
  const cy = (ay + by) / 2 + (bx - ax) * bend;
  return `M${ax},${ay} Q${cx.toFixed(1)},${cy.toFixed(1)} ${bx},${by}`;
}

function hash(n: number): number {
  const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function yarkonY(x: number): number {
  for (let i = 0; i < yarkon.length - 1; i++) {
    const [ax, ay] = yarkon[i];
    const [bx, by] = yarkon[i + 1];
    if (x >= ax && x <= bx) return ay + ((by - ay) * (x - ax)) / (bx - ax);
  }
  return yarkon[0][1];
}

// ---------- אזורים (רשת משושים לשכבת הפערים) ----------

export const HEX_R = 10;

export interface Hex {
  id: number;
  nb: string;
  points: string;
  delay: number;
}

function buildHexes(): Hex[] {
  const w = Math.sqrt(3) * HEX_R;
  const h = 1.5 * HEX_R;
  const out: Hex[] = [];
  let row = 0;
  for (let y = 36; y <= 780; y += h, row++) {
    for (let x = 290 + (row % 2 ? w / 2 : 0); x <= 770; x += w) {
      const p: Pt = [x, y];
      if (!pointInPolygon(p, cityBoundary) || distToPolyline(p, yarkon) < 7) continue;
      const north = y < yarkonY(x);
      let nb = neighbourhoods[0];
      let best = Infinity;
      for (const n of neighbourhoods) {
        if (n.north !== north) continue;
        const d = Math.hypot(n.at[0] - x, n.at[1] - y);
        if (d < best) {
          best = d;
          nb = n;
        }
      }
      const points = Array.from({ length: 6 }, (_, k) => {
        const a = (Math.PI / 180) * (60 * k + 30);
        return `${(x + (HEX_R - 0.8) * Math.cos(a)).toFixed(1)},${(y + (HEX_R - 0.8) * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      out.push({ id: out.length, nb: nb.id, points, delay: Math.hypot(x - 520, y - 420) / 420 });
    }
  }
  return out;
}

export const hexes = buildHexes();

// ---------- מקטעי מהירות ----------

export interface Segment {
  id: string;
  road: string;
  name: string;
  a: Pt;
  b: Pt;
  base: number;
  highway: boolean;
  len: number;
}

export const segments: Segment[] = roads.flatMap((road, r) => {
  const out: Segment[] = [];
  for (let i = 0; i < road.pts.length - 1; i++) {
    const a = road.pts[i];
    const b = road.pts[i + 1];
    // כל מקטע מפוצל לשניים, כדי שהצבע ישתנה לאורך הרחוב
    const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (const [k, [p, q]] of ([[a, m], [m, b]] as Array<[Pt, Pt]>).entries()) {
      const seed = r * 50 + i * 2 + k;
      out.push({
        id: `${road.id}-${i}-${k}`,
        road: road.id,
        name: road.name,
        a: p,
        b: q,
        base: road.speed * (0.72 + 0.56 * hash(seed)),
        highway: !!road.highway,
        len: Math.hypot(q[0] - p[0], q[1] - p[1]),
      });
    }
  }
  return out;
});

export function segmentSpeed(s: Segment, period: Period, day: number): number {
  // ביום שישי התנועה דלילה יותר — המהירות עולה
  const dayBoost = day < 1 ? 1 + (1 - day) * 0.6 : 1 - (day - 1) * 1.5;
  return Math.max(4, s.base * Math.pow(period.speed, 0.7) * dayBoost);
}

// ---------- נפחי תנועה בצמתים ----------

const DIRS = ['צפון', 'מזרח', 'דרום', 'מערב'] as const;

export interface Approach {
  dir: string;
  left: number;
  through: number;
  right: number;
}

export function junctionVolume(j: Junction, period: Period, day: number): number {
  return Math.round(j.base * period.traffic * day);
}

export function junctionApproaches(j: Junction, period: Period, day: number): Approach[] {
  const total = junctionVolume(j, period, day);
  const seed = Number(j.id.slice(1)) * 10;
  const weights = DIRS.map((_, i) => 0.6 + hash(seed + i));
  const sum = weights.reduce((s, v) => s + v, 0);
  return DIRS.map((dir, i) => {
    const v = (total * weights[i]) / sum;
    const left = 0.14 + hash(seed + i + 5) * 0.12;
    const right = 0.12 + hash(seed + i + 9) * 0.1;
    return {
      dir: `גישה מ${dir}`,
      left: Math.round(v * left),
      through: Math.round(v * (1 - left - right)),
      right: Math.round(v * right),
    };
  });
}

export function loadColor(load: number): string {
  if (load >= 0.95) return '#f43f5e';
  if (load >= 0.8) return '#fbbf24';
  return '#34d399';
}

// ---------- תחנות ועליות (רב-קו) ----------

export interface Stop {
  id: string;
  x: number;
  y: number;
  boardings: number;
}

export function nearestNeighbourhood(p: Pt): Neighbourhood {
  let best = neighbourhoods[0];
  let bestD = Infinity;
  for (const n of neighbourhoods) {
    const d = Math.hypot(n.at[0] - p[0], n.at[1] - p[1]);
    if (d < bestD) {
      bestD = d;
      best = n;
    }
  }
  return best;
}

function buildStops(): Stop[] {
  const out: Stop[] = [];
  for (const line of busLines) {
    let carry = 0;
    for (let i = 0; i < line.pts.length - 1; i++) {
      const [ax, ay] = line.pts[i];
      const [bx, by] = line.pts[i + 1];
      const len = Math.hypot(bx - ax, by - ay);
      let t = carry;
      for (; t < len; t += 30) {
        const x = ax + ((bx - ax) * t) / len;
        const y = ay + ((by - ay) * t) / len;
        const nb = nearestNeighbourhood([x, y]);
        out.push({ id: `${line.id}-${out.length}`, x, y, boardings: Math.round((nb.demand * 2600 + 300) * (0.45 + hash(out.length + 7))) });
      }
      carry = t - len;
    }
  }
  return out;
}

export const stops = buildStops();

// ---------- ניתוח ----------

const boosts = new Map<string, number>();
for (const s of suggestions) {
  for (const [id, v] of Object.entries(s.boost)) boosts.set(id, (boosts.get(id) ?? 0) + v);
}

export const servedBySuggestion = new Map<string, string>();
for (const s of suggestions) for (const od of s.serves) servedBySuggestion.set(od, s.code);

export function coverageOf(nb: Neighbourhood, applied: boolean): number {
  return Math.min(0.96, nb.coverage + (applied ? (boosts.get(nb.id) ?? 0) : 0));
}

export function gapOf(nb: Neighbourhood, period: Period, applied: boolean): number {
  return nb.demand * (1 - coverageOf(nb, applied)) * (0.75 + 0.25 * period.demand);
}

export function severityOf(gap: number): Severity {
  if (gap >= 0.4) return 'severe';
  if (gap >= 0.25) return 'moderate';
  return 'served';
}

export const severityLabel: Record<Severity, string> = {
  severe: 'פער חמור',
  moderate: 'פער בינוני',
  served: 'שירות תקין',
};

export const totalPop = neighbourhoods.reduce((s, n) => s + n.pop, 0);
export const addedRiders = suggestions.reduce((s, x) => s + x.riders, 0);

export interface Kpis {
  avgSpeed: number;
  congestedPct: number;
  junctionVolume: number;
  boardings: number;
  coveragePct: number;
}

export function computeKpis(period: Period, day: number, applied: boolean): Kpis {
  let lenSum = 0;
  let speedSum = 0;
  let congested = 0;
  let busSegments = 0;
  for (const s of segments) {
    if (s.highway) continue;
    const v = segmentSpeed(s, period, day);
    lenSum += s.len;
    speedSum += v * s.len;
    busSegments++;
    if (v < 15) congested++;
  }
  const covered = neighbourhoods.reduce((s, n) => s + n.pop * coverageOf(n, applied), 0);
  const volume = junctions.reduce((s, j) => s + junctionVolume(j, period, day), 0);
  return {
    avgSpeed: speedSum / lenSum,
    congestedPct: (congested / busSegments) * 100,
    // מעבר נוסעים לתח״צ מוריד מעט את נפח הרכב הפרטי בצמתים
    junctionVolume: volume * (applied ? 0.975 : 1),
    boardings: (DAILY_BOARDINGS + (applied ? addedRiders : 0)) * period.share * day,
    coveragePct: (covered / totalPop) * 100,
  };
}

export function neighbourhoodBoardings(nb: Neighbourhood, period: Period, day: number): number {
  return Math.round(nb.pop * nb.demand * 1.25 * period.share * day);
}
