import { copyright, site, socialLinks } from '../../content/site';
import { Container } from '../ui/Container';
import { Logo } from './Logo';
import { LinkedInIcon, XIcon } from './SocialIcons';

const icons = {
  linkedin: LinkedInIcon,
  x: XIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <Container className="py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo className="text-base text-foreground/80" />

          <a
            href={`mailto:${site.email}`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {site.email}
          </a>

          <div className="flex items-center gap-5">
            {socialLinks.map((link) => {
              const Icon = icons[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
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
