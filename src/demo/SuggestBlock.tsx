import { Check, Clock, LoaderCircle, Sparkles, TrendingUp, Users, Wallet } from 'lucide-react';
import { cn } from '../lib/cn';
import { analysisSteps, suggestions } from './data';
import { addedRiders, computeKpis, periodOf, type PeriodSel } from './model';
import { Block } from './Sidebar';

interface SuggestBlockProps {
  analysis: 'idle' | 'running' | 'done';
  step: number;
  onRun: () => void;
  applied: boolean;
  onApplied: (v: boolean) => void;
  focus: string | null;
  onFocus: (id: string | null) => void;
  periodSel: PeriodSel;
}

const fmt = (v: number) => Math.round(v).toLocaleString('he-IL');

export function SuggestBlock({ analysis, step, onRun, applied, onApplied, focus, onFocus, periodSel }: SuggestBlockProps) {
  const period = periodOf(periodSel);
  const before = computeKpis(period, 1, false).coveragePct;
  const after = computeKpis(period, 1, true).coveragePct;

  return (
    <Block id="suggest" title="הצעת קווים · ODflow" tint="#2dd4bf">
      {analysis === 'idle' && (
        <>
          <p className="text-xs leading-relaxed text-muted-foreground">
            ODflow משלב קווים ומסלולים (GTFS), תיקופי רב-קו, נפחי תנועה בצמתים ומהירויות אוטובוס — מאתר את אזורי הפער ומציע קווים חדשים.
          </p>
          <button type="button" onClick={onRun} className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-cta transition hover:brightness-110">
            <Sparkles size={15} /> הרצת ניתוח ODflow
          </button>
        </>
      )}

      {analysis === 'running' && (
        <div className="animate-fade-up">
          <ol className="flex flex-col gap-2">
            {analysisSteps.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s.label} className={cn('flex items-start gap-2.5 text-xs transition-opacity', i > step && 'opacity-30')}>
                  <span className={cn('mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border', done ? 'border-primary bg-primary' : active ? 'border-teal-300' : 'border-white/20')}>
                    {done && <Check size={10} strokeWidth={3} className="text-white" />}
                    {active && <LoaderCircle size={10} className="animate-spin text-teal-300" />}
                  </span>
                  <span>
                    <span className="block font-medium text-foreground">{s.label}</span>
                    {(done || active) && <span className="num block text-[10px] text-muted-foreground">{s.detail}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${(step / analysisSteps.length) * 100}%` }} />
          </div>
        </div>
      )}

      {analysis === 'done' && (
        <div className="flex flex-col gap-2.5">
          <div className="animate-fade-up rounded-md border border-primary/30 bg-gradient-to-bl from-primary/20 to-transparent p-3">
            <div className="num text-xl font-bold text-foreground">+{fmt(addedRiders)} נוסעים ביום</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              {suggestions.length} שינויים · {suggestions.reduce((s, x) => s + x.cost, 0).toFixed(1)} מ׳ ₪ בשנה · כיסוי <span className="num">{before.toFixed(1)}%</span> ←{' '}
              <span className="num text-teal-300">{after.toFixed(1)}%</span>
            </div>
            <label className="mt-2.5 flex cursor-pointer items-center justify-between rounded bg-background/50 px-2.5 py-2 text-xs font-medium text-foreground">
              הצגת הרשת עם הקווים המוצעים
              <input type="checkbox" className="sr-only" checked={applied} onChange={(e) => onApplied(e.target.checked)} />
              <span className={cn('relative h-5 w-9 shrink-0 rounded-full transition-colors', applied ? 'bg-primary' : 'bg-white/15')}>
                <span className={cn('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all', applied ? 'right-[18px]' : 'right-0.5')} />
              </span>
            </label>
          </div>

          {suggestions.map((s, i) => {
            const focused = focus === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onFocus(focused ? null : s.id)}
                className={cn('animate-fade-up rounded-md border p-3 text-start transition-all', focused ? 'border-primary/70 bg-primary/10 shadow-cta' : 'border-white/10 bg-white/[0.03] hover:border-primary/40')}
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <div className="flex items-center gap-2">
                  <span className="num rounded-full bg-[#2dd4bf] px-2 py-0.5 text-[10px] font-bold text-background" dir="ltr">
                    {s.code}
                  </span>
                  <span className="text-sm font-bold text-foreground">{s.name}</span>
                  <span className="ms-auto text-[10px] text-muted-foreground">{s.kind}</span>
                </div>
                <div className="mt-2 text-[11px] text-foreground/80">{s.stops.join(' ← ')}</div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users size={11} className="text-teal-300" />
                    <b className="num text-foreground">+{fmt(s.riders)}</b> ביום
                  </span>
                  <span className="flex items-center gap-1.5">
                    <TrendingUp size={11} className="text-teal-300" />
                    <b className="num text-foreground">−{s.minutesSaved}</b> דק׳ לנסיעה
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} className="text-teal-300" />
                    {s.headway}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Wallet size={11} className="text-teal-300" />
                    <span className="num">{s.cost}</span> מ׳ ₪ · {s.buses} אוט׳
                  </span>
                </div>
                {focused && <p className="mt-2 border-t border-white/5 pt-2 text-[11px] leading-relaxed text-muted-foreground">{s.rationale}</p>}
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-[#2dd4bf]" style={{ width: `${s.score}%` }} />
                  </div>
                  <span className="num text-[10px] text-muted-foreground">ציון {s.score}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Block>
  );
}
