import { cn } from '../../lib/cn';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('font-heading font-bold tracking-tight', className)}>
      OD<span className="text-primary">flow</span>
    </span>
  );
}
