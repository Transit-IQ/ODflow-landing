import { LoaderCircle, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '../components/layout/Logo';
import { cn } from '../lib/cn';
import { CityMap, type Layers } from './CityMap';
import { analysisSteps, days, periods } from './data';
import {
  computeKpis,
  dayFactor,
  junctionApproaches,
  junctionById,
  junctionVolume,
  loadColor,
  nbById,
  periodOf,
  type DaySel,
  type Kpis,
  type PeriodSel,
} from './model';
import { AreaBlock, LayersBlock, LegendBlock, TimeBlock } from './Sidebar';
import { SuggestBlock } from './SuggestBlock';
import { useCountUp } from './useCountUp';

type Analysis = 'idle' | 'running' | 'done';

const STEP_MS = 650;
const PLAY_MS = 1100;

const fmt = (v: number, digits = 0) =>
  v.toLocaleString('he-IL', { minimumFractionDigits: digits, maximumFractionDigits: digits });

interface TileDef {
  key: keyof Kpis;
  label: string;
  unit: string;
  tint: string;
  tone?: string;
  digits?: number;
  better: 'up' | 'down';
}

const tiles: TileDef[] = [
  { key: 'avgSpeed', label: 'מהירות אוטובוס ממוצעת', unit: 'קמ״ש', tint: 'linear-gradient(90deg,#e11d48,#f97316,#facc15,#34d399,#60a5fa)', digits: 1, better: 'up' },
  { key: 'congestedPct', label: 'מקטעים בגודש', unit: '% מהרשת', tint: '#f43f5e', tone: '#fb7185', better: 'down' },
  { key: 'junctionVolume', label: 'נפח תנועה בצמתים', unit: 'רכבים/שעה', tint: '#e879f9', tone: '#f0abfc', better: 'down' },
  { key: 'boardings', label: 'עליות לאוטובוס', unit: 'רב-קו', tint: '#14b8a6', tone: '#5eead4', better: 'up' },
  { key: 'coveragePct', label: 'כיסוי תחבורה ציבורית', unit: '% מהתושבים', tint: '#2dd4bf', tone: '#5eead4', digits: 1, better: 'up' },
];

function Tile({ def, value, base, note }: { def: TileDef; value: number; base: number; note: string }) {
  const v = useCountUp(value, 700);
  const delta = value - base;
  const showDelta = Math.abs(delta) / Math.max(1, Math.abs(base)) > 0.001;
  const good = def.better === 'up' ? delta > 0 : delta < 0;
  return (
    <div className="relative min-w-0 flex-1 overflow-hidden px-4 py-2.5">
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: def.tint }} />
      <div className="truncate text-[11px] text-muted-foreground">{def.label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className="num text-[22px] font-bold leading-tight" style={{ color: def.tone ?? '#f5f5f5' }}>
          {fmt(v, def.digits)}
        </span>
        <span className="text-[10px] text-muted-foreground">{def.unit}</span>
      </div>
      <div className={cn('truncate text-[10px]', showDelta ? (good ? 'font-semibold text-teal-300' : 'font-semibold text-rose-300') : 'text-muted-foreground/70')}>
        {showDelta ? `${delta > 0 ? '+' : '−'}${fmt(Math.abs(delta), def.digits)}${def.unit.startsWith('%') ? ' נק׳' : ''} עם הקווים המוצעים` : note}
      </div>
    </div>
  );
}

function JunctionPanel({ id, periodSel, day, onClose }: { id: string; periodSel: PeriodSel; day: number; onClose: () => void }) {
  const j = junctionById.get(id)!;
  const period = periodOf(periodSel);
  const vol = junctionVolume(j, period, day);
  const load = vol / j.cap;
  const approaches = junctionApproaches(j, period, day);
  const max = Math.max(...approaches.flatMap((a) => [a.left, a.through, a.right]));

  return (
    <div key={id} className="absolute left-3 top-3 z-20 w-72 animate-fade-up rounded-lg border border-[#e879f9]/30 bg-background/95 p-4 shadow-2xl backdrop-blur">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold text-[#f0abfc]">נפח תנועה בצומת</div>
          <div className="text-sm font-bold text-foreground">{j.name}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="סגירה" className="rounded p-1 text-muted-foreground hover:text-foreground">
          <X size={14} />
        </button>
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs">
        <span>
          <b className="num text-lg text-foreground">{fmt(vol)}</b> <span className="text-muted-foreground">רכבים/שעה</span>
        </span>
        <span className="num rounded px-1.5 py-0.5 text-[11px] font-semibold" style={{ color: loadColor(load), background: `${loadColor(load)}1f` }}>
          {Math.round(load * 100)}% קיבולת
        </span>
      </div>
      <div className="mt-1 text-[10px] text-muted-foreground">
        {period.name} · <span dir="ltr">{period.hours}</span>
      </div>

      <div className="mt-3 flex flex-col gap-2.5">
        {approaches.map((a) => (
          <div key={a.dir}>
            <div className="mb-1 text-[11px] font-medium text-foreground/90">{a.dir}</div>
            {(
              [
                ['שמאלה', a.left],
                ['ישר', a.through],
                ['ימינה', a.right],
              ] as const
            ).map(([label, v]) => (
              <div key={label} className="flex items-center gap-2 text-[10px]">
                <span className="w-9 text-muted-foreground">{label}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-[#e879f9] transition-all duration-500" style={{ width: `${(v / max) * 100}%` }} />
                </div>
                <span className="num w-9 text-left text-foreground/80">{fmt(v)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 text-[10px] text-muted-foreground/60">נתוני דמו — נפחי פנייה סינתטיים</div>
    </div>
  );
}

export function Dashboard() {
  const [daySel, setDaySel] = useState<DaySel>('avg');
  const [periodSel, setPeriodSel] = useState<PeriodSel>('all');
  const [layers, setLayers] = useState<Layers>({ speed: true, junctions: true, lines: false, boardings: false, od: false, gaps: false, suggestions: true });
  const [area, setArea] = useState<string | null>(null);
  const [junction, setJunction] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis>('idle');
  const [step, setStep] = useState(0);
  const [applied, setApplied] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const asideRef = useRef<HTMLElement>(null);

  const period = periodOf(periodSel);
  const day = dayFactor(daySel);

  useEffect(() => {
    if (analysis !== 'running') return;
    if (step >= analysisSteps.length) {
      const t = setTimeout(() => {
        setAnalysis('done');
        setLayers((l) => ({ ...l, suggestions: true }));
      }, 300);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [analysis, step]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPeriodSel((p) => (p === 'all' ? 0 : (p + 1) % periods.length)), PLAY_MS);
    return () => clearInterval(t);
  }, [playing]);

  const runAnalysis = () => {
    setApplied(false);
    setFocus(null);
    setStep(0);
    setAnalysis('running');
    setLayers((l) => ({ ...l, gaps: true, od: true }));
    document.getElementById('suggest')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const reset = () => {
    setPlaying(false);
    setDaySel('avg');
    setPeriodSel('all');
    setArea(null);
    setJunction(null);
    setFocus(null);
  };

  const kpis = computeKpis(period, day, applied);
  const base = computeKpis(period, day, false);
  const notes: Record<keyof Kpis, string> = {
    avgSpeed: periodSel === 'all' ? 'ממוצע כל היום' : period.name,
    congestedPct: 'מתחת ל־15 קמ״ש',
    junctionVolume: `${15} צמתים מנוטרים`,
    boardings: periodSel === 'all' ? 'ביום · כל העיר' : `ב${period.name}`,
    coveragePct: 'עד 400 מ׳ מקו תדיר',
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:h-screen">
      <header className="flex h-[52px] shrink-0 items-center gap-3 border-b border-white/10 px-4">
        <a href="/" dir="ltr">
          <Logo className="text-lg text-foreground" />
        </a>
        <span className="hidden text-sm text-muted-foreground sm:block">
          ניתוח פערי שירות בתח״צ · <b className="text-foreground">תל אביב-יפו</b>
        </span>
        <span className="ms-auto hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-muted-foreground md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          נתוני דמו · GTFS · רב-קו · ספירות צמתים
        </span>
        <button
          type="button"
          onClick={runAnalysis}
          disabled={analysis === 'running'}
          className="ms-auto flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-cta transition hover:brightness-110 disabled:opacity-80 md:ms-0"
        >
          {analysis === 'running' ? <LoaderCircle size={15} className="animate-spin" /> : <Sparkles size={15} />}
          {analysis === 'running' ? 'מנתח…' : analysis === 'done' ? 'הרצה מחדש' : 'הרצת ניתוח ODflow'}
        </button>
      </header>

      <div className="grid flex-1 grid-cols-1 lg:min-h-0 lg:grid-cols-[330px_minmax(0,1fr)]">
        <aside ref={asideRef} className="scrollbar-thin order-last overflow-y-auto border-white/10 bg-card/40 lg:order-none lg:border-l">
          <AreaBlock area={area} onArea={setArea} periodSel={periodSel} day={day} applied={applied} />
          <TimeBlock
            periodSel={periodSel}
            onPeriod={(p) => {
              setPlaying(false);
              setPeriodSel(p);
            }}
            daySel={daySel}
            onDay={setDaySel}
            dayValue={day}
            playing={playing}
            onPlay={() => setPlaying((v) => !v)}
            onReset={reset}
          />
          <LayersBlock layers={layers} onToggle={(k) => setLayers((l) => ({ ...l, [k]: !l[k] }))} suggestionsReady={analysis === 'done'} />
          <SuggestBlock analysis={analysis} step={step} onRun={runAnalysis} applied={applied} onApplied={setApplied} focus={focus} onFocus={setFocus} periodSel={periodSel} />
          <LegendBlock />
        </aside>

        <main className="flex flex-col lg:min-h-0">
          <div className="flex shrink-0 divide-x divide-x-reverse divide-white/[0.07] overflow-x-auto border-b border-white/10 bg-card/40">
            {tiles.map((t) => (
              <Tile key={t.key} def={t} value={kpis[t.key]} base={base[t.key]} note={notes[t.key]} />
            ))}
          </div>

          <div className="relative h-[70vh] lg:h-auto lg:min-h-0 lg:flex-1">
            <CityMap
              period={period}
              day={day}
              layers={layers}
              applied={applied}
              analysis={analysis}
              area={area}
              junction={junction}
              focusSuggestion={focus}
              onArea={setArea}
              onJunction={setJunction}
              onFocusSuggestion={(id) => {
                setFocus(id);
                document.getElementById('suggest')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {junction && <JunctionPanel id={junction} periodSel={periodSel} day={day} onClose={() => setJunction(null)} />}

              <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-white/10 bg-background/90 px-4 py-2.5 shadow-xl backdrop-blur">
                <div key={`${periodSel}-${daySel}`} className="fade-in text-sm font-bold text-foreground">
                  {daySel === 'avg' ? 'ממוצע' : `יום ${days[daySel]}`} · {period.name}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  <span dir="ltr">{period.hours}</span>
                  {area && ` · ${nbById.get(area)!.name}`}
                  {playing && ' · ▶ מריץ יום'}
                </div>
              </div>

              {analysis === 'idle' && (
                <button
                  type="button"
                  onClick={runAnalysis}
                  className="absolute bottom-3 right-3 flex animate-fade-up items-center gap-2 rounded-full border border-primary/40 bg-background/85 px-4 py-2 text-xs font-medium text-foreground shadow-cta backdrop-blur transition-colors hover:border-primary"
                >
                  <Sparkles size={13} className="text-teal-300" /> איפה חסרים קווים?
                </button>
              )}
            </CityMap>
          </div>
        </main>
      </div>
    </div>
  );
}
