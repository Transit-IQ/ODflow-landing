import { memo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  busLines,
  cityBoundary,
  coastline,
  junctions,
  nearbyCities,
  neighbourhoods,
  odFlows,
  speedColor,
  suggestions,
  yarkon,
  type Period,
} from './data';
import {
  arcPath,
  gapOf,
  hexes,
  junctionVolume,
  loadColor,
  nbById,
  segments,
  segmentSpeed,
  servedBySuggestion,
  severityOf,
  smoothPath,
  stops,
} from './model';

export interface Layers {
  speed: boolean;
  junctions: boolean;
  lines: boolean;
  boardings: boolean;
  od: boolean;
  gaps: boolean;
  suggestions: boolean;
}

interface CityMapProps {
  period: Period;
  day: number;
  layers: Layers;
  applied: boolean;
  analysis: 'idle' | 'running' | 'done';
  area: string | null;
  junction: string | null;
  focusSuggestion: string | null;
  onArea: (id: string | null) => void;
  onJunction: (id: string | null) => void;
  onFocusSuggestion: (id: string | null) => void;
  children?: ReactNode;
}

interface Tip {
  x: number;
  y: number;
  title: string;
  lines: string[];
}

const TEAL = '#2dd4bf';
const ROSE = '#f43f5e';
const fmt = (v: number) => Math.round(v).toLocaleString('he-IL');

const GAP_FILL = { severe: ['#f43f5e', 0.34], moderate: ['#fbbf24', 0.2], served: ['#14b8a6', 0.06] } as const;

const GapLayer = memo(function GapLayer({ period, applied }: { period: Period; applied: boolean }) {
  return (
    <g>
      {hexes.map((h) => {
        const [fill, opacity] = GAP_FILL[severityOf(gapOf(nbById.get(h.nb)!, period, applied))];
        return (
          <polygon
            key={h.id}
            className="hex"
            data-nb={h.nb}
            points={h.points}
            fill={fill}
            fillOpacity={opacity}
            style={{ animationDelay: `${h.delay.toFixed(2)}s` }}
          />
        );
      })}
    </g>
  );
});

/** שכבת משושים שקופה שתופסת לחיצות על אזורים גם כששכבת הפערים כבויה. */
const HitLayer = memo(function HitLayer() {
  return (
    <g fill="transparent">
      {hexes.map((h) => (
        <polygon key={h.id} data-nb={h.nb} points={h.points} />
      ))}
    </g>
  );
});

export function CityMap({
  period,
  day,
  layers,
  applied,
  analysis,
  area,
  junction,
  focusSuggestion,
  onArea,
  onJunction,
  onFocusSuggestion,
  children,
}: CityMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const showTip = (e: MouseEvent, title: string, lines: string[]) => {
    const rect = wrapRef.current!.getBoundingClientRect();
    setTip({ x: e.clientX - rect.left, y: e.clientY - rect.top, title, lines });
  };
  const hideTip = () => setTip(null);

  const onAreaMove = (e: MouseEvent<SVGGElement>) => {
    const id = (e.target as SVGElement).dataset.nb;
    if (!id) return;
    const nb = nbById.get(id)!;
    const sev = severityOf(gapOf(nb, period, applied));
    showTip(e, nb.name, [`${fmt(nb.pop)} תושבים`, sev === 'served' ? 'שירות תקין' : sev === 'severe' ? 'פער שירות חמור' : 'פער שירות בינוני']);
  };

  const showSuggestions = analysis === 'done' && layers.suggestions;
  const dimBase = showSuggestions && focusSuggestion !== null;

  return (
    <div ref={wrapRef} className="relative h-full w-full overflow-hidden" onMouseLeave={hideTip}>
      <svg viewBox="200 10 640 790" preserveAspectRatio="xMidYMid meet" className="h-full w-full select-none" role="img" aria-label="מפת תל אביב-יפו">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="1" />
          </pattern>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id="scan" x1="1" x2="0">
            <stop offset="0" stopColor={TEAL} stopOpacity="0" />
            <stop offset="0.85" stopColor={TEAL} stopOpacity="0.16" />
            <stop offset="1" stopColor={TEAL} stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#grid)" />

        {/* ים */}
        <polygon points={[...coastline, [-3000, 1200], [-3000, -400]].join(' ')} fill="#0a1730" />
        <text x="300" y="300" fill="#3b6a9a" fillOpacity="0.6" fontSize="16" fontWeight="600" letterSpacing="2" transform="rotate(-78 300 300)">
          הים התיכון
        </text>

        {nearbyCities.map((c) => (
          <text key={c.name} x={c.at[0]} y={c.at[1]} textAnchor="middle" fontSize="11" fill="#64748b" fillOpacity="0.8">
            {c.name}
          </text>
        ))}

        {/* העיר */}
        <polygon points={cityBoundary.join(' ')} fill="#13284a" fillOpacity="0.55" stroke={TEAL} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 4" />

        <g onMouseMove={onAreaMove} onMouseLeave={hideTip} onClick={(e) => onArea((e.target as SVGElement).dataset.nb ?? null)} className="cursor-pointer">
          <HitLayer />
          <g className="layer" style={{ opacity: layers.gaps ? 1 : 0 }}>
            <GapLayer period={period} applied={applied} />
          </g>
          {area && (
            <g pointerEvents="none">
              {hexes
                .filter((h) => h.nb === area)
                .map((h) => (
                  <polygon key={h.id} points={h.points} fill="#a78bfa" fillOpacity="0.16" stroke="#a78bfa" strokeOpacity="0.5" strokeWidth="0.8" />
                ))}
            </g>
          )}
        </g>

        {/* הירקון */}
        <path d={smoothPath(yarkon)} fill="none" stroke="#1d4f7c" strokeWidth="7" strokeLinecap="round" pointerEvents="none" />
        <text x="455" y="290" fontSize="9" fontStyle="italic" fill="#4f86b8" pointerEvents="none">
          הירקון
        </text>

        {/* מהירויות אוטובוס לפי מקטע */}
        <g className="layer" style={{ opacity: layers.speed ? (dimBase ? 0.35 : 1) : 0, pointerEvents: layers.speed ? 'auto' : 'none' }}>
          {segments.map((s) => {
            const v = segmentSpeed(s, period, day);
            return (
              <line
                key={s.id}
                x1={s.a[0]}
                y1={s.a[1]}
                x2={s.b[0]}
                y2={s.b[1]}
                stroke={speedColor(v)}
                strokeWidth={s.highway ? 5 : 3.4}
                strokeLinecap="round"
                className="seg"
                onMouseMove={(e) => showTip(e, s.name, [`מהירות אוטובוס: ${v.toFixed(1)} קמ״ש`, v < 15 ? 'מקטע בגודש' : 'זרימה סבירה'])}
                onMouseLeave={hideTip}
              />
            );
          })}
        </g>

        {/* קווים קיימים */}
        <g className="layer" style={{ opacity: layers.lines ? (dimBase ? 0.25 : 1) : 0, pointerEvents: layers.lines ? 'auto' : 'none' }}>
          {busLines.map((l) => (
            <g key={l.id} onMouseMove={(e) => showTip(e, l.name, [`${l.freq} אוטובוסים לשעה בשיא`, `כל ${Math.round(60 / l.freq)} דק׳`])} onMouseLeave={hideTip}>
              <path d={smoothPath(l.pts)} fill="none" stroke="transparent" strokeWidth="10" />
              <path d={smoothPath(l.pts)} fill="none" stroke="#e2e8f0" strokeOpacity="0.75" strokeWidth="1.6" strokeDasharray="5 3" strokeLinecap="round" />
              <g transform={`translate(${l.pts[l.pts.length - 1][0]},${l.pts[l.pts.length - 1][1]})`}>
                <rect x="-10" y="-7" width="20" height="14" rx="3" fill="#0f1f3e" stroke="#e2e8f0" strokeOpacity="0.6" />
                <text textAnchor="middle" y="3.5" fontSize="8.5" fontWeight="700" fill="#e2e8f0">
                  {l.id}
                </text>
              </g>
            </g>
          ))}
        </g>

        {/* עליות ברב-קו */}
        <g className="layer" style={{ opacity: layers.boardings ? 1 : 0, pointerEvents: layers.boardings ? 'auto' : 'none' }}>
          {stops.map((s) => {
            const v = s.boardings * period.share * day;
            return (
              <circle
                key={s.id}
                cx={s.x}
                cy={s.y}
                r={1.5 + Math.sqrt(s.boardings) / 14}
                fill="#14b8a6"
                fillOpacity="0.75"
                stroke="#0f1f3e"
                strokeWidth="0.8"
                onMouseMove={(e) => showTip(e, 'תחנת אוטובוס', [`${fmt(v)} תיקופי רב-קו`, period.share === 1 ? 'ביום' : `ב${period.name}`])}
                onMouseLeave={hideTip}
              />
            );
          })}
        </g>

        {/* ביקושי מוצא–יעד */}
        <g className="layer" style={{ opacity: layers.od ? 1 : 0, pointerEvents: layers.od ? 'auto' : 'none' }}>
          {odFlows.map((f) => {
            const a = nbById.get(f.from)!;
            const b = nbById.get(f.to)!;
            const fixedBy = applied ? servedBySuggestion.get(f.id) : undefined;
            const unmet = !f.servedBy && !fixedBy;
            const color = unmet ? ROSE : fixedBy ? TEAL : '#94a3b8';
            const d = arcPath(a.at, b.at);
            const status = f.servedBy ? `קו ישיר: ${f.servedBy}` : fixedBy ? `קו ישיר חדש: ${fixedBy}` : 'אין קו ישיר — 1–2 מעברים';
            return (
              <g key={f.id} onMouseMove={(e) => showTip(e, `${a.name} ↔ ${b.name}`, [`${fmt(f.trips)} נסיעות ביום`, status])} onMouseLeave={hideTip}>
                <path d={d} fill="none" stroke="transparent" strokeWidth="10" />
                <path d={d} fill="none" stroke={color} strokeOpacity="0.18" strokeWidth={2 + f.trips / 700} strokeLinecap="round" />
                <path d={d} fill="none" stroke={color} strokeWidth={1 + f.trips / 2600} strokeDasharray="3 10" strokeLinecap="round" className="flow" />
              </g>
            );
          })}
        </g>

        {/* קווים מוצעים */}
        {showSuggestions && (
          <g>
            {suggestions.map((s, i) => {
              const d = smoothPath(s.pts);
              const delay = i * 0.45;
              const dim = focusSuggestion !== null && focusSuggestion !== s.id;
              const last = s.pts[s.pts.length - 1];
              return (
                <g
                  key={s.id}
                  className="layer cursor-pointer"
                  style={{ opacity: dim ? 0.12 : 1 }}
                  onClick={() => onFocusSuggestion(focusSuggestion === s.id ? null : s.id)}
                  onMouseMove={(e) => showTip(e, `${s.code} · ${s.name}`, [`+${fmt(s.riders)} נוסעים ביום`, s.headway])}
                  onMouseLeave={hideTip}
                >
                  <path d={d} fill="none" stroke={TEAL} strokeWidth="13" strokeOpacity="0.35" filter="url(#glow)" className="fade-in" style={{ animationDelay: `${delay + 0.6}s` }} />
                  <path d={d} pathLength={1} fill="none" stroke={s.kind === 'קו חדש' ? TEAL : '#a7f3d0'} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="draw" style={{ animationDelay: `${delay}s` }} />
                  {s.pts.map(([x, y], k) => (
                    <circle key={k} cx={x} cy={y} r="4" fill="#0f1f3e" stroke={TEAL} strokeWidth="2" className="pop" style={{ animationDelay: `${delay + 0.5 + k * 0.1}s` }} />
                  ))}
                  <circle r="4.5" fill="#f5f5f5" className="fade-in" style={{ animationDelay: `${delay + 1.6}s` }}>
                    <animateMotion dur={`${5 + i}s`} repeatCount="indefinite" path={d} />
                  </circle>
                  <g transform={`translate(${last[0]},${last[1] - 15})`} className="pop" style={{ animationDelay: `${delay + 0.3}s` }}>
                    <rect x="-19" y="-9" width="38" height="18" rx="9" fill={TEAL} />
                    <text textAnchor="middle" y="4" fontSize="10" fontWeight="700" fill="#0f1f3e" direction="ltr">
                      {s.code}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        )}

        {/* נפחי תנועה בצמתים */}
        <g className="layer" style={{ opacity: layers.junctions ? 1 : 0, pointerEvents: layers.junctions ? 'auto' : 'none' }}>
          {junctions.map((j) => {
            const vol = junctionVolume(j, period, day);
            const load = vol / j.cap;
            const color = loadColor(load);
            const r = 4 + Math.sqrt(vol) / 11;
            const selected = junction === j.id;
            return (
              <g
                key={j.id}
                className="cursor-pointer"
                onClick={() => onJunction(selected ? null : j.id)}
                onMouseMove={(e) => showTip(e, j.name, [`${fmt(vol)} רכבים לשעה`, `ניצול קיבולת ${Math.round(load * 100)}%`])}
                onMouseLeave={hideTip}
              >
                {load >= 0.95 && <circle cx={j.at[0]} cy={j.at[1]} r={r} fill="none" stroke={color} strokeWidth="1.5" className="pulse" />}
                <circle cx={j.at[0]} cy={j.at[1]} r={r} fill={color} fillOpacity="0.22" stroke={color} strokeWidth={selected ? 2.6 : 1.6} className="jn" />
                <circle cx={j.at[0]} cy={j.at[1]} r="2.2" fill={color} />
                {selected && <circle cx={j.at[0]} cy={j.at[1]} r={r + 5} fill="none" stroke="#f5f5f5" strokeWidth="1.2" strokeDasharray="3 3" />}
              </g>
            );
          })}
        </g>

        {/* שמות שכונות */}
        <g pointerEvents="none">
          {neighbourhoods.map((n) => {
            const active = n.id === area;
            return (
              <text
                key={n.id}
                x={n.at[0]}
                y={n.at[1]}
                textAnchor="middle"
                fontSize={active ? 12 : 9.5}
                fontWeight={active ? 700 : 500}
                fill={active ? '#ddd6fe' : '#e2e8f0'}
                fillOpacity={active ? 1 : 0.6}
                stroke="#0f1f3e"
                strokeWidth="3"
                strokeOpacity="0.6"
                paintOrder="stroke"
              >
                {n.name}
              </text>
            );
          })}
        </g>

        {analysis === 'running' && (
          <rect x="840" y="-100" width="140" height="1000" fill="url(#scan)" className="scan" pointerEvents="none" />
        )}
      </svg>

      {tip && (
        <div
          className="pointer-events-none absolute z-30 min-w-[150px] rounded-md border border-white/10 bg-background/95 px-3 py-2 text-xs shadow-xl backdrop-blur"
          style={{ left: tip.x + 14, top: tip.y + 14 }}
        >
          <div className="mb-0.5 font-semibold text-foreground">{tip.title}</div>
          {tip.lines.map((l) => (
            <div key={l} className="text-muted-foreground">
              {l}
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}
