import { ArrowRight } from 'lucide-react';
import { solution } from '../../content/home';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { DashboardMockup } from './DashboardMockup';

export function Solution() {
  return (
    <Section labelledBy="solution-heading">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-medium tracking-wide text-primary">{solution.eyebrow}</p>
            <h2 id="solution-heading" className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              {solution.headline}
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">{solution.body}</p>
            <a
              href={solution.cta.href}
              className="inline-flex items-center text-sm font-medium text-primary transition-colors hover:opacity-80"
            >
              {solution.cta.label}
              <ArrowRight size={14} className="ml-2" />
            </a>
          </div>

          <DashboardMockup />
        </div>
      </Container>
    </Section>
  );
}
