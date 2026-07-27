import { problem, problemCallouts } from '../../content/home';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

export function Problem() {
  return (
    <Section tone="light" labelledBy="problem-heading">
      <Container>
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-medium tracking-wide text-primary">{problem.eyebrow}</p>
            <h2 id="problem-heading" className="mb-6 text-3xl font-bold leading-tight text-light-foreground md:text-4xl">
              {problem.headline}
            </h2>
            <p className="text-base leading-relaxed text-light-body">{problem.body}</p>
          </div>

          <div className="flex flex-col gap-5 lg:pt-10">
            {problemCallouts.map(({ id, icon: Icon, stat, label }) => (
              <div
                key={id}
                className="flex items-start gap-4 rounded-lg border border-light-border bg-light-card p-5 shadow-light-card"
              >
                <div className="mt-0.5 rounded-md bg-primary/10 p-2">
                  <Icon size={20} className="shrink-0 text-primary" />
                </div>
                <div>
                  <div className="mb-0.5 font-heading text-lg font-bold text-light-foreground">{stat}</div>
                  <div className="text-sm leading-snug text-light-muted">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
