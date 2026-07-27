import { trust, trustItems } from '../../content/home';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

export function Trust() {
  return (
    <Section labelledBy="trust-heading" className="py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 id="trust-heading" className="mb-10 text-center text-xl font-semibold text-foreground">
            {trust.headline}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {trustItems.map(({ id, icon: Icon, label }) => (
              <div
                key={id}
                className="flex flex-col items-center gap-3 rounded-lg border border-white/10 bg-card p-6 text-center"
              >
                <div className="rounded-md bg-primary/10 p-2.5">
                  <Icon size={20} className="shrink-0 text-primary" />
                </div>
                <span className="text-sm leading-snug text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
