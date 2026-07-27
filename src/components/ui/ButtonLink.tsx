import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Size = 'sm' | 'md' | 'lg';

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm shadow-cta hover:shadow-lg',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  size?: Size;
  children: ReactNode;
}

export function ButtonLink({ size = 'md', className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center justify-center rounded-md bg-primary font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90',
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
