import { hero } from '../../content/home';
import { ButtonLink } from '../ui/ButtonLink';
import { Container } from '../ui/Container';
import { HeroBackdrop } from './HeroBackdrop';

const MIN_HEIGHT = '88vh';

export function Hero() {
  return (
    <section aria-label="Hero" className="relative overflow-hidden bg-background" style={{ minHeight: MIN_HEIGHT }}>
      <HeroBackdrop />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(70% 60%, transparent 30%, rgba(15,31,61,0.6) 100%)',
        }}
      />

      <Container className="relative flex flex-col items-center justify-center text-center" >
        <div className="flex flex-col items-center justify-center" style={{ minHeight: MIN_HEIGHT }}>
          <div className="max-w-3xl">
            <div className="mb-6 animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium tracking-wide text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {hero.badge}
              </span>
            </div>

            <h1 className="mb-6 animate-fade-up text-4xl font-bold leading-tight text-foreground md:text-6xl">
              {hero.headline}
            </h1>

            <p className="mx-auto mb-10 max-w-2xl animate-fade-up text-base leading-relaxed text-muted-foreground md:text-lg">
              {hero.description}
            </p>

            <div className="animate-fade-up">
              <ButtonLink href={hero.cta.href} size="lg">
                {hero.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground/50">Scroll</span>
          <div
            className="h-8 w-px"
            style={{ background: 'linear-gradient(rgba(13,148,136,0.4), transparent)' }}
          />
        </div>
      </Container>
    </section>
  );
}
