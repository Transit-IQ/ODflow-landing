import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SectionProps {
  id?: string;
  labelledBy?: string;
  tone?: 'dark' | 'light';
  className?: string;
  children: ReactNode;
}

export function Section({ id, labelledBy, tone = 'dark', className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('py-24', tone === 'dark' ? 'bg-background' : 'bg-light', className)}
    >
      {children}
    </section>
  );
}
