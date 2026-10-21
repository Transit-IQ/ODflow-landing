import { Pause, Play, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import type { Layers } from './CityMap';
import { days, neighbourhoods, periods, speedBands, speedColor } from './data';
import {
  coverageOf,
  gapOf,
  nbById,
  neighbourhoodBoardings,
  periodOf,
  segments,
  segmentSpeed,
  severityLabel,
  severityOf,
  type DaySel,
  type PeriodSel,
  type Severity,
} from './model';

export function Block({ title, tint, children, id }: { title: string; tint: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="border-b border-white/[0.07] px-4 py-4">
      <h3 className="mb-3 flex items-center gap-2 text-[13px] font-bold text-foreground">
        <span className="h-3.5 w-1 rounded-full" style={{ background: tint }} />
        {title}
      </h3>
      {children}
    </section>
  );
}

const sevDot: Record<Severity, string> = { severe: '#f43f5e', moderate: '#fbbf24', served: '#14b8a6' };

interface AreaBlockProps {
  area: string | null;
  onArea: (id: string | null) => void;
  periodSel: PeriodSel;
  day: number;
  applied: boolean;
}

export function AreaBlock({ area, onArea, periodSel, day, applied }: AreaBlockProps) {
  const period = periodOf(periodSel);
  const nb = area ? nbById.get(area)! : null;
  return (
    <Block title="אזור לניתוח" tint="#a78bfa">
      <div className="scrollbar-thin max-h-44 overflow-y-auto rounded-md border border-white/[0.07] bg-black/10 p-1">
        <button
          type="button"
          onClick={() => onArea(null)}
          className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-start text-xs', area === null ? 'bg-[#a78bfa]/15 text-foreground' : 'text-muted-foreground hover:bg-white/5')}
        >
          כל העיר
        </button>
        {neighbourhoods.map((n) => {
          const sev = severityOf(gapOf(n, period, applied));
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => onArea(n.id)}
              className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-start text-xs transition-colors', area === n.id ? 'bg-[#a78bfa]/15 text-foreground' : 'text-muted-foreground hover:bg-white/5')}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full transition-colors" style={{ background: sevDot[sev] }} />
              {n.name}
            </button>
          );
        })}
      </div>

      {nb && (
        <div key={nb.id} className="mt-3 animate-fade-up rounded-md border border-[#a78bfa]/25 bg-[#a78bfa]/[0.06] p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-foreground">{nb.name}</span>
            <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold" style={{ color: sevDot[severityOf(gapOf(nb, period, applied))], background: 'rgba(255,255,255,0.05)' }}>
              {severityLabel[severityOf(gapOf(nb, period, applied))]}
            </span>
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
            <dt className="text-muted-foreground">תושבים</dt>
            <dd className="num text-foreground">{nb.pop.toLocaleString('he-IL')}</dd>
            <dt className="text-muted-foreground">כיסוי תח״צ</dt>
            <dd className="num text-foreground">
              {Math.round(nb.coverage * 100)}%
              {applied && coverageOf(nb, true) > nb.coverage && <span className="text-teal-300"> ← {Math.round(coverageOf(nb, true) * 100)}%</span>}
            </dd>
            <dt className="text-muted-foreground">עליות (רב-קו)</dt>
            <dd className="num text-foreground">{neighbourhoodBoardings(nb, period, day).toLocaleString('he-IL')}</dd>
            <dt className="text-muted-foreground">מדד ביקוש</dt>
            <dd className="num text-foreground">{Math.round(nb.demand * 100)}</dd>
          </dl>
        </div>
      )}
    </Block>
  );
}

interface TimeBlockProps {
  periodSel: PeriodSel;
  onPeriod: (p: PeriodSel) => void;
  daySel: DaySel;
  onDay: (d: DaySel) => void;
  dayValue: number;
  playing: boolean;
  onPlay: () => void;
  onReset: () => void;
}

export function TimeBlock({ periodSel, onPeriod, daySel, onDay, dayValue, playing, onPlay, onReset }: TimeBlockProps) {
  const profile = periods.map((p) => {
    let len = 0;
    let sum = 0;
    for (const s of segments) {
      if (s.highway) continue;
      len += s.len;
      sum += segmentSpeed(s, p, dayValue) * s.len;
    }
    return sum / len;
  });
  const max = Math.max(...profile);

  return (
    <Block title="חתך זמן" tint="#fbbf24">
      <div className="mb-2 grid grid-cols-7 gap-1">
        {days.map((d, i) => (
          <button key={d} type="button" onClick={() => onDay(i)} className={cn('rounded py-1 text-xs font-semibold transition-colors', daySel === i ? 'bg-amber-400/90 text-background' : 'bg-white/[0.04] text-muted-foreground hover:text-foreground')}>
            {d}
          </button>
        ))}
        <button type="button" onClick={() => onDay('avg')} className={cn('rounded py-1 text-[10px] font-semibold transition-colors', daySel === 'avg' ? 'bg-amber-400/90 text-background' : 'bg-white/[0.04] text-muted-foreground hover:text-foreground')}>
          ממוצע
        </button>
      </div>

      <div className="flex flex-col gap-0.5">
        {periods.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => onPeriod(i)}
            className={cn('flex items-center gap-2 rounded px-2 py-1.5 text-xs transition-colors', periodSel === i ? 'bg-amber-400/15 text-foreground' : 'text-muted-foreground hover:bg-white/5')}
          >
            <span className="num w-5 text-[10px] font-bold text-amber-300/80">P{i + 1}</span>
            <span className="flex-1 text-start">{p.name}</span>
            <span className="num text-[10px] opacity-70" dir="ltr">{p.hours}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPeriod('all')}
          className={cn('mt-1 rounded border px-2 py-1.5 text-xs transition-colors', periodSel === 'all' ? 'border-amber-400/60 bg-amber-400/10 text-foreground' : 'border-white/10 text-muted-foreground hover:text-foreground')}
        >
          כל שעות היום (ממוצע)
        </button>
      </div>

      <div className="mt-3 flex h-14 items-end gap-1" dir="ltr">
        {[...profile].reverse().map((v, k) => {
          const i = profile.length - 1 - k;
          return (
            <button
              key={i}
              type="button"
              title={`${periods[i].name}: ${v.toFixed(1)} קמ״ש`}
              onClick={() => onPeriod(i)}
              className={cn('flex-1 rounded-t transition-all duration-500', periodSel === i ? 'opacity-100 ring-1 ring-white/70' : 'opacity-60 hover:opacity-90')}
              style={{ height: `${(v / max) * 100}%`, background: speedColor(v) }}
            />
          );
        })}
      </div>
      <div className="mt-1 text-[10px] text-muted-foreground">מהירות אוטובוס ממוצעת לפי חלון זמן · לחיצה מסננת</div>

      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onPlay} className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-primary py-2 text-xs font-semibold text-primary-foreground transition hover:brightness-110">
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'עצור' : 'הרצת יום'}
        </button>
        <button type="button" onClick={onReset} className="flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-2 text-xs text-muted-foreground transition hover:text-foreground">
          <RotateCcw size={12} /> איפוס
        </button>
      </div>
    </Block>
  );
}

const layerItems: Array<{ key: keyof Layers; label: string; color: string; note: string }> = [
  { key: 'speed', label: 'מהירויות אוטובוס', color: '#facc15', note: 'GPS לפי מקטע' },
  { key: 'junctions', label: 'נפחי תנועה בצמתים', color: '#e879f9', note: 'ספירות צמתים' },
  { key: 'lines', label: 'קווי אוטובוס קיימים', color: '#e2e8f0', note: 'GTFS' },
  { key: 'boardings', label: 'עליות בתחנות', color: '#14b8a6', note: 'רב-קו' },
  { key: 'od', label: 'ביקושי מוצא–יעד', color: '#f43f5e', note: 'מטריצת OD' },
  { key: 'gaps', label: 'פערי שירות לפי אזור', color: '#fb7185', note: 'ניתוח ODflow' },
  { key: 'suggestions', label: 'קווים מוצעים', color: '#2dd4bf', note: 'ניתוח ODflow' },
];

export function LayersBlock({ layers, onToggle, suggestionsReady }: { layers: Layers; onToggle: (k: keyof Layers) => void; suggestionsReady: boolean }) {
  return (
    <Block title="שכבות" tint="#38bdf8">
      <div className="flex flex-col gap-0.5">
        {layerItems.map(({ key, label, color, note }) => {
          const disabled = key === 'suggestions' && !suggestionsReady;
          const on = layers[key] && !disabled;
          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(key)}
              className={cn('flex items-center gap-2.5 rounded px-2 py-1.5 text-xs transition-colors', disabled ? 'cursor-not-allowed opacity-40' : 'hover:bg-white/5')}
            >
              <span className="h-2.5 w-2.5 rounded-sm transition-opacity" style={{ background: color, opacity: on ? 1 : 0.25 }} />
              <span className={cn('flex-1 text-start font-medium', on ? 'text-foreground' : 'text-muted-foreground')}>{label}</span>
              <span className="text-[10px] text-muted-foreground/60">{note}</span>
              <span className={cn('relative h-4 w-7 shrink-0 rounded-full transition-colors', on ? 'bg-primary' : 'bg-white/10')}>
                <span className={cn('absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all', on ? 'right-3.5' : 'right-0.5')} />
              </span>
            </button>
          );
        })}
      </div>
    </Block>
  );
}

export function LegendBlock() {
  return (
    <Block title="מקרא" tint="linear-gradient(#e11d48,#facc15,#60a5fa)">
      <div className="text-[11px] text-muted-foreground">מהירות אוטובוס (קמ״ש)</div>
      <div className="mt-1.5 flex gap-1">
        {speedBands.map((b) => (
          <div key={b.label} className="flex-1">
            <div className="h-1.5 rounded-full" style={{ background: b.color }} />
            <div className="num mt-1 text-center text-[10px] text-muted-foreground">{b.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[11px] text-muted-foreground">ניצול קיבולת בצומת · גודל העיגול = נפח</div>
      <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted-foreground">
        {[
          ['#34d399', 'עד 80%'],
          ['#fbbf24', '80–95%'],
          ['#f43f5e', '95%+'],
        ].map(([c, l]) => (
          <span key={l} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: c, background: `${c}33` }} />
            <span className="num">{l}</span>
          </span>
        ))}
      </div>
      <p className="mt-4 text-[10px] leading-relaxed text-muted-foreground/60">נתוני דמו להמחשה בלבד. הערכים מודלים ואינם נתונים רשמיים של משרד התחבורה או עיריית תל אביב-יפו.</p>
    </Block>
  );
}
