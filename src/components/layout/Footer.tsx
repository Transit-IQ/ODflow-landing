import { copyright, legalLinks, site, socialLinks } from '../../content/site';
import { Container } from '../ui/Container';
import { Logo } from './Logo';
import { LinkedInIcon } from './SocialIcons';

const icons = {
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <Container className="py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo className="text-base text-foreground/80" />

          <div className="flex flex-col items-center gap-2">
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {site.email}
            </a>
            <nav aria-label="Legal" className="flex items-center gap-4">
              {legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs text-muted-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            {socialLinks.map((link) => {
              const Icon = icons[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon />
                </a>
              );
            })}
            <span className="ml-2 text-xs text-muted-foreground/60">{copyright}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
